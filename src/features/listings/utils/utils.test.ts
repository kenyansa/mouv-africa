import { describe, expect, it } from 'vitest';
import type { Listing } from '../types';
import { filterListings } from './filter-listings';
import { formatAmount } from './format-price';
import { resizedImageUrl } from './image-url';

const listing = (overrides: Partial<Listing>) =>
  ({ name: '', city: '', description: '', category: 'other', ...overrides }) as Listing;

describe('filterListings', () => {
  const flat = listing({ name: 'Mlimani', city: 'Nairobi', category: 'apartment' });
  const plot = listing({ name: 'Plot', city: 'Nakuru', category: 'land' });

  it('returns everything by default', () => {
    expect(filterListings([flat, plot], ' ', 'all')).toEqual([flat, plot]);
  });

  it('searches case-insensitively and combines with the category', () => {
    expect(filterListings([flat, plot], 'nairobi', 'all')).toEqual([flat]);
    expect(filterListings([flat, plot], 'nairobi', 'land')).toEqual([]);
  });
});

describe('formatAmount', () => {
  it.each([
    [{ amount: 45, currency: 'USD', period: null }, '$45'],
    [{ amount: 12.5, currency: 'USD', period: null }, '$12.50'],
    [{ amount: 8000, currency: 'KES', period: null }, /8,000$/],
  ])('formats %o', (price, expected) => {
    expect(formatAmount(price)).toMatch(expected);
  });
});

describe('resizedImageUrl', () => {
  it('resizes ImageKit images and leaves other URLs unchanged', () => {
    expect(resizedImageUrl('https://ik.imagekit.io/a/b.jpg', 800)).toContain('?tr=w-800');
    expect(resizedImageUrl('https://example.com/b.jpg', 800)).toBe('https://example.com/b.jpg');
    expect(resizedImageUrl('not a url', 800)).toBe('not a url');
  });
});
