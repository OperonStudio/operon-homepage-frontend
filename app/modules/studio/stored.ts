/**
 * Something this browser remembers under a key, to read with
 * `useSyncExternalStore`. Changes made in other tabs are heard too.
 */
export function createStore<T>(empty: T) {
  const listeners = new Set<() => void>();
  // The hook compares by reference, so the same text has to come back as the
  // same value.
  let cache = { raw: "", value: empty };

  return {
    empty: () => empty,
    read(key: string): T {
      const raw = localStorage.getItem(key) ?? "";
      if (raw !== cache.raw) {
        try {
          cache = { raw, value: raw ? JSON.parse(raw) : empty };
        } catch {
          cache = { raw, value: empty };
        }
      }
      return cache.value;
    },
    /** Throws when the browser refuses, such as when its storage is full. */
    write(key: string, value: T) {
      localStorage.setItem(key, JSON.stringify(value));
      for (const listener of listeners) listener();
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      window.addEventListener("storage", listener);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", listener);
      };
    },
  };
}
