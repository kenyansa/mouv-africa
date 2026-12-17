import { htmlToText } from '../utils/html-to-text';
import type { Listing, ListingCategory, Price, PricePeriod } from '../types';
import type { ListingDto } from './listing.dto';

const CATEGORY_BY_PROPERTY_TYPE: Record<string, ListingCategory> = {
  apartment: 'apartment',
  house: 'house',
  'commercial-space': 'commercial',
  'storage-unit': 'storage',
  'storage-units': 'storage',
  land: 'land',
  vehicle: 'vehicle',
};

export function toListing(dto: ListingDto): Listing {
  const category = toCategory(dto.propertyType?.name);
  const offer = dto.listingStatus === 'SALE' ? 'sale' : 'rent';

  return {
    id: dto._id,
    name: dto.name?.trim() || 'Untitled listing',
    city:
      dto.location?.cityTown?.trim() ||
      dto.location?.neighborhood?.trim() ||
      dto.location?.country?.trim() ||
      'Location on request',
    description: htmlToText(dto.description ?? ''),
    category,
    offer,
    price: toPrice(dto, category, offer),
    rating: positiveOrNull(dto.rating),
    guests: countOrNull(dto.details?.maxGuests),
    bedrooms: countOrNull(dto.details?.bedrooms),
    imageUrl: dto.images?.find((image) => image.url)?.url ?? null,
  };
}

function toCategory(propertyType = ''): ListingCategory {
  return CATEGORY_BY_PROPERTY_TYPE[propertyType.trim().toLowerCase()] ?? 'other';
}

function toPrice(
  { pricing, currency }: ListingDto,
  category: ListingCategory,
  offer: Listing['offer']
): Price | null {
  const code = currency?.currencyCode?.toUpperCase() ?? '';
  if (!pricing || !/^[A-Z]{3}$/.test(code)) return null;

  const sellingPrice = positiveOrNull(pricing.sellingPrice);
  const rentalPrice = positiveOrNull(pricing.nightlyPrice);

  if (offer === 'sale') {
    const amount = sellingPrice ?? rentalPrice;
    return amount ? { amount, currency: code, period: null } : null;
  }

  if (rentalPrice) {
    return {
      amount: rentalPrice,
      currency: code,
      period: toPeriod(pricing.paymentFrequency, category),
    };
  }

  const hiringPrice = positiveOrNull(pricing.hiringPrice);
  return hiringPrice ? { amount: hiringPrice, currency: code, period: null } : null;
}

/** Hosts type the frequency by hand, so match on its first letters to tolerate misspellings. */
function toPeriod(paymentFrequency: string | undefined, category: ListingCategory): PricePeriod {
  const frequency = paymentFrequency?.trim().toLowerCase() ?? '';
  if (frequency.startsWith('mon')) return 'month';
  if (frequency.startsWith('quart')) return 'quarter';
  if (frequency.startsWith('ann') || frequency.startsWith('year')) return 'year';
  return category === 'apartment' || category === 'house' ? 'night' : 'day';
}

function positiveOrNull(value: number | undefined): number | null {
  return typeof value === 'number' && value > 0 ? value : null;
}

function countOrNull(value: number | undefined): number | null {
  return Number.isInteger(value) ? positiveOrNull(value) : null;
}
