import { Navigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { LoginForm, useAuth } from '@/features/auth';

export function LoginPage() {
  const { user } = useAuth();
  const location = useLocation();
  const { from = ROUTES.home } = (location.state ?? {}) as { from?: string };

  // Also runs right after a successful sign-in, returning the user to where they were.
  if (user) return <Navigate to={from} replace />;

  return (
    <main className="grid min-h-screen place-items-center px-4">
      <title>Sign in | Mouv Africa</title>
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-card">
        <LoginForm />
      </div>
    </main>
  );
}
