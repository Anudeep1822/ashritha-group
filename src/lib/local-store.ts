import { useSyncExternalStore } from "react";

/**
 * A value kept in the browser's localStorage and read with React's
 * useSyncExternalStore, so server-rendered HTML and the browser never disagree:
 * the page first renders `fallback`, then switches to the saved value.
 *
 * If storage is blocked (private mode, cookies disabled) the value is kept in
 * memory, so the page still works until it is closed.
 */
export type LocalStore<T> = {
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => T;
  getServerSnapshot: () => T;
  set: (value: T) => void;
};

export function createLocalStore<T>(key: string, fallback: T): LocalStore<T> {
  const listeners = new Set<() => void>();
  let storageWorks = true;
  let memory: string | null = null;
  let cachedText: string | null | undefined;
  let cachedValue: T = fallback;

  function readText(): string | null {
    if (storageWorks) {
      try {
        return window.localStorage.getItem(key);
      } catch {
        storageWorks = false;
      }
    }
    return memory;
  }

  function getSnapshot(): T {
    const text = readText();
    if (text !== cachedText) {
      cachedText = text;
      cachedValue = fallback;
      if (text !== null) {
        try {
          cachedValue = JSON.parse(text) as T;
        } catch {
          // Unreadable saved value: fall back to the default.
        }
      }
    }
    return cachedValue;
  }

  function set(value: T) {
    const text = JSON.stringify(value);
    memory = text;
    if (storageWorks) {
      try {
        window.localStorage.setItem(key, text);
      } catch {
        storageWorks = false;
      }
    }
    listeners.forEach((listener) => listener());
  }

  function subscribe(listener: () => void) {
    // Keeps two tabs of the site in step.
    const onStorage = (event: StorageEvent) => {
      if (event.key === key || event.key === null) listener();
    };
    listeners.add(listener);
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  return { subscribe, getSnapshot, getServerSnapshot: () => fallback, set };
}

export function useLocalStore<T>(store: LocalStore<T>): [T, (value: T) => void] {
  const value = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  return [value, store.set];
}
