import { queryOptions, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchListing, fetchListings } from '../api/listings-api';

const listingsQuery = queryOptions({
  queryKey: ['listings'],
  queryFn: ({ signal }) => fetchListings(signal),
});

export function useListings() {
  return useQuery(listingsQuery);
}

export function useListing(id: string) {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ['listings', id],
    queryFn: ({ signal }) => fetchListing(id, signal),
    // Opening a listing from the grid renders immediately from the data already loaded.
    initialData: () =>
      queryClient.getQueryData(listingsQuery.queryKey)?.find((listing) => listing.id === id),
    initialDataUpdatedAt: () => queryClient.getQueryState(listingsQuery.queryKey)?.dataUpdatedAt,
  });
}
