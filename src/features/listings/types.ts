export type ListingCategory =
  'apartment' | 'house' | 'commercial' | 'storage' | 'land' | 'vehicle' | 'other';

export type PricePeriod = 'night' | 'day' | 'month' | 'quarter' | 'year';

export interface Price {
  amount: number;
  /** ISO 4217 code, for example "KES". */
  currency: string;
  /** Null for one-off amounts such as a sale price. */
  period: PricePeriod | null;
}

export interface Listing {
  id: string;
  name: string;
  city: string;
  description: string;
  category: ListingCategory;
  offer: 'rent' | 'sale';
  /** Null when the host has not published a price. */
  price: Price | null;
  rating: number | null;
  guests: number | null;
  bedrooms: number | null;
  imageUrl: string | null;
}
