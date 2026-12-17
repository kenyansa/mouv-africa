import { env } from '@/config/env';
import type { Session } from '../types';

const SIGN_IN_URL = 'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword';
const REFRESH_URL = 'https://securetoken.googleapis.com/v1/token';
const DEFAULT_ERROR_MESSAGE = 'We could not sign you in. Please try again.';
const INVALID_CREDENTIALS_MESSAGE = 'That email or password is incorrect.';

const ERROR_MESSAGES: Record<string, string> = {
  INVALID_LOGIN_CREDENTIALS: INVALID_CREDENTIALS_MESSAGE,
  INVALID_PASSWORD: INVALID_CREDENTIALS_MESSAGE,
  EMAIL_NOT_FOUND: INVALID_CREDENTIALS_MESSAGE,
  USER_DISABLED: 'This account has been disabled.',
  TOO_MANY_ATTEMPTS_TRY_LATER: 'Too many attempts. Please wait a moment and try again.',
};

interface SignInResponse {
  idToken: string;
  localId: string;
  email: string;
  refreshToken: string;
  expiresIn: string;
}

interface RefreshResponse {
  id_token: string;
  refresh_token: string;
  expires_in: string;
}

/** An auth failure whose message is safe to show to the user. */
export class AuthError extends Error {
  override readonly name = 'AuthError';
}

export async function signInWithPassword(email: string, password: string): Promise<Session> {
  const response = await fetch(`${SIGN_IN_URL}?key=${env.firebaseApiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  }).catch(() => {
    throw new AuthError('We could not reach the sign-in service. Check your connection.');
  });

  if (!response.ok) throw new AuthError(await readErrorMessage(response));

  const data = (await response.json()) as SignInResponse;
  return {
    id: data.localId,
    email: data.email,
    token: data.idToken,
    refreshToken: data.refreshToken,
    expiresAt: toExpiryTime(data.expiresIn),
  };
}

/** Returns the renewed session, or null when Firebase rejects the refresh token. */
export async function refreshSession(
  session: Session,
  refreshToken: string
): Promise<Session | null> {
  const response = await fetch(`${REFRESH_URL}?key=${env.firebaseApiKey}`, {
    method: 'POST',
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refreshToken }),
  });

  if (response.status === 400 || response.status === 401 || response.status === 403) return null;
  if (!response.ok) throw new Error(`Session refresh failed (${response.status})`);

  const data = (await response.json()) as RefreshResponse;
  return {
    ...session,
    token: data.id_token,
    refreshToken: data.refresh_token,
    expiresAt: toExpiryTime(data.expires_in),
  };
}

async function readErrorMessage(response: Response): Promise<string> {
  const body = (await response.json().catch(() => null)) as {
    error?: { message?: string };
  } | null;
  // Firebase may append detail, for example "TOO_MANY_ATTEMPTS_TRY_LATER : ...".
  const code = body?.error?.message?.split(' ')[0] ?? '';
  return ERROR_MESSAGES[code] ?? DEFAULT_ERROR_MESSAGE;
}

function toExpiryTime(expiresInSeconds: string): number {
  return Date.now() + Number(expiresInSeconds) * 1000;
}
