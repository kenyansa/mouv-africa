/**
 * The subset of the API's listing record that this app uses.
 * Add a field only when the UI needs it; the mapper drops everything else.
 */
export interface ListingDto {
  _id: string;
  name?: string;
  description?: string;
  listingStatus?: string;
  rating?: number;
  propertyType?: { name?: string };
  location?: { cityTown?: string; neighborhood?: string; country?: string };
  details?: { bedrooms?: number; maxGuests?: number };
  currency?: { currencyCode?: string };
  pricing?: {
    /** The base rent for every rental type, not only overnight stays. */
    nightlyPrice?: number;
    sellingPrice?: number;
    hiringPrice?: number;
    /** Free text, for example "Monthly" or "Quartely". */
    paymentFrequency?: string;
  };
  images?: Array<{ url?: string }>;
}
