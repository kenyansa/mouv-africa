import { createPersistentStore } from '@/lib/persistent-store';
import { refreshSession } from './api/firebase-auth';
import type { Session } from './types';

const STORAGE_KEY = 'mouv-auth';
const REFRESH_BUFFER_MS = 60_000;

export const sessionStore = createPersistentStore<Session | null>(STORAGE_KEY, (raw) =>
  isSession(raw) ? raw : null
);

let pendingRefresh: Promise<string | null> | null = null;

/** Returns a valid access token, renewing it first when it is about to expire. */
export async function getAccessToken(): Promise<string | null> {
  const session = sessionStore.get();
  if (!session) return null;

  const { refreshToken, expiresAt } = session;
  if (!refreshToken || !expiresAt) return session.token;
  if (expiresAt - Date.now() > REFRESH_BUFFER_MS) return session.token;

  // Parallel requests share one refresh.
  pendingRefresh ??= renew(session, refreshToken).finally(() => {
    pendingRefresh = null;
  });
  return pendingRefresh;
}

async function renew(session: Session, refreshToken: string): Promise<string | null> {
  try {
    const renewed = await refreshSession(session, refreshToken);
    // The user may have signed out, or in as someone else, while this was in flight.
    if (sessionStore.get() === session) sessionStore.set(renewed);
    return sessionStore.get()?.token ?? null;
  } catch {
    // Temporary failure: stay signed in and let this request continue as a guest.
    return null;
  }
}

function isSession(raw: unknown): raw is Session {
  return typeof raw === 'object' && raw !== null && 'token' in raw && typeof raw.token === 'string';
}
