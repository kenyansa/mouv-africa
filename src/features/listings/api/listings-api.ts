import { postToCore } from '@/lib/core-api';
import type { Listing } from '../types';
import { toListing } from './listing-mapper';
import type { ListingDto } from './listing.dto';

const ENDPOINT = 'listClientListings';

// Without this filter the API also returns deleted, suspended and pending listings.
const ACTIVE_ONLY = { status: 'ACTIVE' };

/** Fetches every active listing. The endpoint does not support paging. */
export async function fetchListings(signal?: AbortSignal): Promise<Listing[]> {
  const records = await postToCore<ListingDto[]>(ENDPOINT, ACTIVE_ONLY, signal);
  return (records ?? []).map(toListing);
}

/** Resolves to null when the listing does not exist or is no longer active. */
export async function fetchListing(id: string, signal?: AbortSignal): Promise<Listing | null> {
  const records = await postToCore<ListingDto[]>(ENDPOINT, { ...ACTIVE_ONLY, _id: id }, signal);
  const record = records?.[0];
  return record ? toListing(record) : null;
}
