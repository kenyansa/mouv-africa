import { ImageOff } from 'lucide-react';
import { useState } from 'react';
import type { Listing } from '../types';
import { resizedImageUrl } from '../utils/image-url';

interface ListingImageProps {
  listing: Listing;
  width: number;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function ListingImage({ listing, width, className = '', loading }: ListingImageProps) {
  const [failed, setFailed] = useState(false);

  if (!listing.imageUrl || failed) {
    return (
      <div className="grid h-full w-full place-items-center bg-skeleton text-placeholder">
        <ImageOff size={28} aria-label="No photo available" />
      </div>
    );
  }

  return (
    <img
      src={resizedImageUrl(listing.imageUrl, width)}
      alt={listing.name}
      loading={loading}
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
