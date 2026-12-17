export interface Session {
  token: string;
  id?: string;
  email?: string;
  refreshToken?: string;
  /** Epoch milliseconds. */
  expiresAt?: number;
}

/** The part of a session the UI may see. Tokens stay inside the auth feature. */
export type AuthUser = Pick<Session, 'id' | 'email'>;
