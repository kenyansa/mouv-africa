import { useSyncExternalStore } from 'react';
import { signInWithPassword } from '../api/firebase-auth';
import { sessionStore } from '../session';
import type { AuthUser } from '../types';

interface Auth {
  user: AuthUser | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
}

async function signIn(email: string, password: string): Promise<void> {
  sessionStore.set(await signInWithPassword(email, password));
}

function signOut(): void {
  sessionStore.set(null);
}

export function useAuth(): Auth {
  const user = useSyncExternalStore(sessionStore.subscribe, sessionStore.get);
  return { user, signIn, signOut };
}
