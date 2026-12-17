import { useSyncExternalStore } from 'react';
import { createPersistentStore } from '@/lib/persistent-store';

const savedIdsStore = createPersistentStore<string[]>('mouv-saved-listings', (raw) =>
  Array.isArray(raw) ? raw.filter((id): id is string => typeof id === 'string') : []
);

function toggleSaved(id: string): void {
  const savedIds = savedIdsStore.get();
  savedIdsStore.set(
    savedIds.includes(id) ? savedIds.filter((savedId) => savedId !== id) : [...savedIds, id]
  );
}

/** Saved listings live in this browser only; the API has no endpoint for them yet. */
export function useSavedListings() {
  const savedIds = useSyncExternalStore(savedIdsStore.subscribe, savedIdsStore.get);
  return { isSaved: (id: string) => savedIds.includes(id), toggleSaved };
}
