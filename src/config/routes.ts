export const ROUTES = {
  home: '/',
  listing: '/listings/:id',
  login: '/login',
} as const;

export function listingPath(id: string): string {
  return `/listings/${encodeURIComponent(id)}`;
}
