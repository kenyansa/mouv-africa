import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { ListingsPage } from './ListingsPage';

const LISTINGS = [
  { _id: '1', name: 'Mlimani', propertyType: { name: 'Apartment' } },
  { _id: '2', name: 'Lakeside plot', propertyType: { name: 'land' } },
];
const successResponse = () => Response.json({ Status: 200, Payload: LISTINGS });

const renderPage = () =>
  render(
    <QueryClientProvider
      client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}
    >
      <MemoryRouter>
        <ListingsPage />
      </MemoryRouter>
    </QueryClientProvider>
  );

describe('ListingsPage', () => {
  it('lists results and narrows them by search and category', async () => {
    vi.stubGlobal('fetch', async () => successResponse());
    const user = userEvent.setup();
    renderPage();

    expect(await screen.findByRole('link', { name: 'Mlimani' })).toHaveAttribute(
      'href',
      '/listings/1'
    );

    await user.click(screen.getByRole('button', { name: 'Land' }));
    expect(screen.queryByText('Mlimani')).not.toBeInTheDocument();
    expect(screen.getByText('Lakeside plot')).toBeInTheDocument();

    await user.type(screen.getByRole('textbox'), 'mlimani');
    expect(screen.getByText('No listings match that search.')).toBeInTheDocument();
  });

  it('shows an error with a working retry instead of an empty list', async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(new Response(null, { status: 405 }))
      .mockResolvedValueOnce(successResponse());
    vi.stubGlobal('fetch', fetchMock);
    renderPage();

    await userEvent.click(await screen.findByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('Mlimani')).toBeInTheDocument();
  });
});
