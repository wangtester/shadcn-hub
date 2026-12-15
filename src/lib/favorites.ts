"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const KEY = "shadcn-hub:favorites";
const EVENT = "hub:favorites";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

function getServerSnapshot() {
  return "";
}

function read(raw: string): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function useFavorites() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const ids = useMemo(() => read(raw), [raw]);
  const set = useMemo(() => new Set(ids), [ids]);

  const toggle = useCallback((id: string) => {
    const current = read(getSnapshot());
    const next = current.includes(id) ? current.filter((x) => x !== id) : [id, ...current];
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  const addMany = useCallback((newIds: string[]) => {
    const current = read(getSnapshot());
    const merged = Array.from(new Set([...newIds, ...current]));
    try {
      window.localStorage.setItem(KEY, JSON.stringify(merged));
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  const clear = useCallback(() => {
    try {
      window.localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { ids, set, has: (id: string) => set.has(id), toggle, addMany, clear };
}
