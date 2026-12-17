import { Outlet, ScrollRestoration } from 'react-router-dom';
import { Header } from './Header';

export function RootLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <ScrollRestoration />
    </>
  );
}
