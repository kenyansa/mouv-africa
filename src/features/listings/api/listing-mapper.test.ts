import { describe, expect, it } from 'vitest';
import { toListing } from './listing-mapper';
import type { ListingDto } from './listing.dto';

const KES = { currencyCode: 'kes' };
const USD = { currencyCode: 'usd' };

const priceOf = (dto: Partial<ListingDto>) => toListing({ _id: '1', ...dto }).price;

describe('toListing', () => {
  it('keeps the currency the host chose', () => {
    expect(
      priceOf({
        currency: KES,
        propertyType: { name: 'Apartment' },
        pricing: { nightlyPrice: 8000 },
      })
    ).toEqual({ amount: 8000, currency: 'KES', period: 'night' });
  });

  it('uses the selling price, without a period, for sales', () => {
    expect(
      priceOf({ currency: USD, listingStatus: 'SALE', pricing: { sellingPrice: 250_000 } })
    ).toEqual({ amount: 250_000, currency: 'USD', period: null });
  });

  it.each([
    ['Monhly', 'month'],
    ['Quartely', 'quarter'],
    ['Annually', 'year'],
    [undefined, 'day'],
  ])('reads payment frequency %s as %s', (paymentFrequency, period) => {
    expect(
      priceOf({
        currency: USD,
        propertyType: { name: 'commercial-space' },
        pricing: { nightlyPrice: 30, paymentFrequency },
      })?.period
    ).toBe(period);
  });

  it('falls back to the hiring price when the base rent is zero', () => {
    expect(priceOf({ currency: USD, pricing: { nightlyPrice: 0, hiringPrice: 20 } })?.amount).toBe(
      20
    );
  });

  it('does not invent values that the API did not provide', () => {
    expect(toListing({ _id: '1', details: { maxGuests: 0, bedrooms: 1.4 } })).toMatchObject({
      price: null,
      rating: null,
      guests: null,
      bedrooms: null,
      imageUrl: null,
    });
  });

  it('drops private owner data returned by the API', () => {
    const record = { _id: '1', organisation: { idNumber: 'private-value' } };
    expect(JSON.stringify(toListing(record))).not.toContain('private-value');
  });

  it('converts HTML descriptions to plain text', () => {
    const description = '<div>Fully&nbsp; furnished</div><div>Pool &amp; gym</div>';
    expect(toListing({ _id: '1', description }).description).toBe('Fully furnished\nPool & gym');
  });
});
