import { afterEach, describe, expect, it, vi } from 'vitest';
import { postToCore, setAccessTokenProvider } from './core-api';

const stubFetch = (response: Response) => {
  const fetchMock = vi.fn<typeof fetch>(async () => response);
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
};

afterEach(() => setAccessTokenProvider(async () => null));

describe('postToCore', () => {
  it('unwraps the payload and sends the access token as SKEY', async () => {
    const fetchMock = stubFetch(Response.json({ Status: 200, Payload: ['a'] }));
    setAccessTokenProvider(async () => 'token');

    await expect(postToCore('things', {})).resolves.toEqual(['a']);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://core.test/things',
      expect.objectContaining({ headers: { 'Content-Type': 'application/json', SKEY: 'token' } })
    );
  });

  it('rejects on HTTP errors', async () => {
    stubFetch(new Response(null, { status: 405 }));
    await expect(postToCore('things', {})).rejects.toMatchObject({ status: 405 });
  });

  it('rejects on failures reported inside an HTTP 200', async () => {
    stubFetch(Response.json({ Status: 500, Message: 'Nope' }));
    await expect(postToCore('things', {})).rejects.toThrow('Nope');
  });
});
