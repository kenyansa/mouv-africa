import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthError } from '../api/firebase-auth';
import { useAuth } from '../hooks/useAuth';

export function LoginForm() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await signIn(email, password);
    } catch (cause) {
      setError(
        cause instanceof AuthError ? cause.message : 'Something went wrong. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <p className="text-xs font-bold tracking-wider text-accent uppercase">Welcome back</p>
      <h1 className="mt-2 font-display text-4xl text-brand">Sign in to mouv.</h1>

      <Input
        label="Email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        containerClassName="mt-7"
      />
      <Input
        label="Password"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        containerClassName="mt-4"
      />

      {error && (
        <p role="alert" className="mt-3 text-sm text-accent-dark">
          {error}
        </p>
      )}

      <Button type="submit" className="mt-6 w-full" loading={submitting}>
        Continue
      </Button>
    </form>
  );
}
