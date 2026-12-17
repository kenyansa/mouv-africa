import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { LoginPage } from './LoginPage';

const signIn = async () => {
  render(
    <MemoryRouter initialEntries={[{ pathname: '/login', state: { from: '/listings/1' } }]}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/listings/1" element={<p>Previous page</p>} />
      </Routes>
    </MemoryRouter>
  );
  await userEvent.type(screen.getByLabelText('Email'), 'guest@example.com');
  await userEvent.type(screen.getByLabelText('Password'), 'password');
  await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
};

describe('LoginPage', () => {
  it('explains rejected credentials', async () => {
    vi.stubGlobal('fetch', async () =>
      Response.json({ error: { message: 'INVALID_LOGIN_CREDENTIALS' } }, { status: 400 })
    );
    await signIn();
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'That email or password is incorrect.'
    );
  });

  it('returns to the previous page after signing in', async () => {
    vi.stubGlobal('fetch', async () =>
      Response.json({ idToken: 't', localId: '1', refreshToken: 'r', expiresIn: '3600' })
    );
    await signIn();
    expect(await screen.findByText('Previous page')).toBeInTheDocument();
  });
});
