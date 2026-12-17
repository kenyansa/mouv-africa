export interface PersistentStore<T> {
  get: () => T;
  set: (value: T) => void;
  /** Compatible with React's `useSyncExternalStore`. */
  subscribe: (listener: () => void) => () => void;
}

/**
 * A small observable value backed by localStorage and kept in sync across tabs.
 * `parse` receives untrusted data and must return a valid value.
 */
export function createPersistentStore<T>(
  key: string,
  parse: (raw: unknown) => T
): PersistentStore<T> {
  const listeners = new Set<() => void>();

  const read = (): T => {
    try {
      return parse(JSON.parse(localStorage.getItem(key) ?? 'null'));
    } catch {
      return parse(null);
    }
  };

  let current = read();
  const notify = () => listeners.forEach((listener) => listener());

  window.addEventListener('storage', (event) => {
    // `key` is null when another tab clears all storage.
    if (event.key !== key && event.key !== null) return;
    current = read();
    notify();
  });

  return {
    get: () => current,
    set: (value) => {
      current = value;
      try {
        if (value === null) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Storage can be blocked or full. The value still applies to this tab.
      }
      notify();
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
