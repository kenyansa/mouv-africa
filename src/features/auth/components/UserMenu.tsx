import { LogOut, UserRound } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export function UserMenu() {
  const { user, signOut } = useAuth();
  if (!user) return null;

  const displayName = user.email?.split('@')[0] ?? 'Account';

  return (
    <button
      type="button"
      onClick={signOut}
      aria-label={`Sign out ${displayName}`}
      className="flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-semibold text-brand transition hover:border-brand"
    >
      <UserRound size={16} />
      {displayName}
      <LogOut size={14} className="text-muted" />
    </button>
  );
}
