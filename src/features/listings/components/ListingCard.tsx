import { Heart, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { listingPath } from '@/config/routes';
import type { Listing } from '../types';
import { ListingImage } from './ListingImage';
import { ListingPrice } from './ListingPrice';

interface ListingCardProps {
  listing: Listing;
  saved: boolean;
  onToggleSaved: () => void;
}

export function ListingCard({ listing, saved, onToggleSaved }: ListingCardProps) {
  return (
    <article className="group relative">
      <div className="relative aspect-[1.08] overflow-hidden rounded-2xl bg-skeleton">
        <ListingImage
          listing={listing}
          width={800}
          loading="lazy"
          className="transition duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold tracking-wider text-brand uppercase">
          For {listing.offer}
        </span>
      </div>

      <div className="flex justify-between gap-3 pt-4">
        <div>
          <h3 className="font-bold text-brand">
            {/* The ::after overlay makes the whole card clickable while keeping one real link. */}
            <Link to={listingPath(listing.id)} className="after:absolute after:inset-0">
              {listing.name}
            </Link>
          </h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-muted">
            <MapPin size={13} />
            {listing.city}
          </p>
        </div>
        {listing.rating && (
          <span className="flex items-center gap-1 text-sm font-semibold text-brand">
            <Star size={14} className="fill-accent text-accent" />
            {listing.rating}
          </span>
        )}
      </div>

      <p className="mt-3 text-sm text-muted">
        <ListingPrice price={listing.price} />
        {listing.guests && ` · ${listing.guests} ${listing.guests === 1 ? 'guest' : 'guests'}`}
      </p>

      <button
        type="button"
        onClick={onToggleSaved}
        aria-pressed={saved}
        aria-label={`Save ${listing.name}`}
        className="absolute top-3 right-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-brand backdrop-blur transition hover:scale-105"
      >
        <Heart size={17} className={saved ? 'fill-accent text-accent' : ''} />
      </button>
    </article>
  );
}
