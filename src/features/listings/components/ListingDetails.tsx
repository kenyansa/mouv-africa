import { BedDouble, Heart, MapPin, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useSavedListings } from '../hooks/useSavedListings';
import type { Listing } from '../types';
import { ListingImage } from './ListingImage';
import { ListingPrice } from './ListingPrice';

export function ListingDetails({ listing }: { listing: Listing }) {
  const { isSaved, toggleSaved } = useSavedListings();
  const saved = isSaved(listing.id);

  return (
    <article className="overflow-hidden rounded-3xl bg-white">
      <div className="aspect-[16/8]">
        <ListingImage listing={listing} width={1600} />
      </div>

      <div className="grid gap-8 p-6 md:grid-cols-[1fr_240px] md:p-9">
        <div>
          <p className="text-xs font-bold tracking-wider text-accent uppercase">
            For {listing.offer}
          </p>
          <h1 className="mt-2 font-display text-4xl text-brand">{listing.name}</h1>
          <p className="mt-2 flex items-center gap-1 text-muted">
            <MapPin size={15} />
            {listing.city}
          </p>
          <p className="mt-6 leading-7 whitespace-pre-line text-muted">{listing.description}</p>
          <div className="mt-6 flex gap-5 text-sm font-semibold text-brand">
            {listing.bedrooms && (
              <span className="flex items-center gap-2">
                <BedDouble size={17} />
                {listing.bedrooms} {listing.bedrooms === 1 ? 'bedroom' : 'bedrooms'}
              </span>
            )}
            {listing.guests && (
              <span className="flex items-center gap-2">
                <UserRound size={17} />
                {listing.guests} {listing.guests === 1 ? 'guest' : 'guests'}
              </span>
            )}
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-line p-5">
          <ListingPrice price={listing.price} amountClassName="text-2xl font-bold" />
          {/* Enable once the booking API exists. */}
          <Button variant="secondary" className="mt-5 w-full" disabled title="Coming soon">
            {listing.offer === 'sale' ? 'Contact seller' : 'Reserve'}
          </Button>
          <Button
            variant="ghost"
            className="mt-3 flex w-full items-center justify-center gap-2"
            aria-pressed={saved}
            onClick={() => toggleSaved(listing.id)}
          >
            <Heart size={16} className={saved ? 'fill-accent text-accent' : ''} />
            {saved ? 'Saved to your list' : 'Save for later'}
          </Button>
        </aside>
      </div>
    </article>
  );
}
