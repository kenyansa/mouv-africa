import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getAccessToken, sessionStore } from './session';

const expiredSession = () => ({ token: 'old', refreshToken: 'refresh', expiresAt: Date.now() });
const renewedResponse = () =>
  Response.json({ id_token: 'new', refresh_token: 'refresh-2', expires_in: '3600' });

beforeEach(() => sessionStore.set(null));

describe('getAccessToken', () => {
  it('returns null when signed out', async () => {
    await expect(getAccessToken()).resolves.toBeNull();
  });

  it('refreshes an expiring token once for parallel requests', async () => {
    const fetchMock = vi.fn(async () => renewedResponse());
    vi.stubGlobal('fetch', fetchMock);
    sessionStore.set(expiredSession());

    await expect(Promise.all([getAccessToken(), getAccessToken()])).resolves.toEqual([
      'new',
      'new',
    ]);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(sessionStore.get()?.refreshToken).toBe('refresh-2');
  });

  it('signs out when the refresh token is rejected', async () => {
    vi.stubGlobal('fetch', async () => new Response(null, { status: 400 }));
    sessionStore.set(expiredSession());

    await expect(getAccessToken()).resolves.toBeNull();
    expect(sessionStore.get()).toBeNull();
  });

  it('stays signed in when the refresh fails temporarily', async () => {
    vi.stubGlobal('fetch', async () => new Response(null, { status: 503 }));
    sessionStore.set(expiredSession());

    await expect(getAccessToken()).resolves.toBeNull();
    expect(sessionStore.get()).not.toBeNull();
  });

  it('does not restore a session the user ended during a refresh', async () => {
    vi.stubGlobal('fetch', async () => {
      sessionStore.set(null);
      return renewedResponse();
    });
    sessionStore.set(expiredSession());

    await expect(getAccessToken()).resolves.toBeNull();
    expect(sessionStore.get()).toBeNull();
  });
});
