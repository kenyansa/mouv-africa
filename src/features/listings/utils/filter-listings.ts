import type { Listing, ListingCategory } from '../types';

export type CategoryFilter = ListingCategory | 'all';

export const CATEGORY_FILTERS: ReadonlyArray<{ value: CategoryFilter; label: string }> = [
  { value: 'all', label: 'All listings' },
  { value: 'apartment', label: 'Apartments' },
  { value: 'house', label: 'Houses' },
  { value: 'commercial', label: 'Workspaces' },
  { value: 'storage', label: 'Storage' },
  { value: 'land', label: 'Land' },
  { value: 'vehicle', label: 'Vehicles' },
];

export function filterListings(
  listings: Listing[],
  searchTerm: string,
  category: CategoryFilter
): Listing[] {
  const term = searchTerm.trim().toLowerCase();

  return listings.filter(
    (listing) =>
      (category === 'all' || listing.category === category) &&
      [listing.name, listing.city, listing.category, listing.description].some((text) =>
        text.toLowerCase().includes(term)
      )
  );
}
