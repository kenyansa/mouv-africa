import { createBrowserRouter } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { ErrorPage } from '@/pages/ErrorPage';
import { ListingDetailsPage } from '@/pages/ListingDetailsPage';
import { ListingsPage } from '@/pages/ListingsPage';
import { LoginPage } from '@/pages/LoginPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { RootLayout } from './layout/RootLayout';

export const router = createBrowserRouter([
  {
    errorElement: <ErrorPage />,
    children: [
      {
        element: <RootLayout />,
        children: [
          { path: ROUTES.home, element: <ListingsPage /> },
          { path: ROUTES.listing, element: <ListingDetailsPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
      { path: ROUTES.login, element: <LoginPage /> },
    ],
  },
]);
