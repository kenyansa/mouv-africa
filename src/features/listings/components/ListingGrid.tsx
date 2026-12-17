import { useSavedListings } from '../hooks/useSavedListings';
import type { Listing } from '../types';
import { ListingCard } from './ListingCard';
import { ListingSkeleton } from './ListingSkeleton';

const GRID_CLASSES = 'grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3';
const SKELETON_COUNT = 6;

interface ListingGridProps {
  listings: Listing[];
  loading: boolean;
}

export function ListingGrid({ listings, loading }: ListingGridProps) {
  const { isSaved, toggleSaved } = useSavedListings();

  if (loading) {
    return (
      <div className={GRID_CLASSES} role="status" aria-label="Loading listings">
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <ListingSkeleton key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className={GRID_CLASSES}>
      {listings.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          saved={isSaved(listing.id)}
          onToggleSaved={() => toggleSaved(listing.id)}
        />
      ))}
    </div>
  );
}
