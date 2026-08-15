"use client";

import { useSyncExternalStore } from "react";

const KEY = "cyber-render-demo-user";

export type DemoUser = { name: string; email: string };

/**
 * Client-only stand-in for a real session so the dashboard UI can be demoed
 * before an authentication backend is wired up.
 */
let cachedRaw: string | null = null;
let cachedUser: DemoUser | null = null;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Caches the parsed object so the snapshot stays referentially stable. */
function getSnapshot(): DemoUser | null {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return null;
  }

  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedUser = raw ? (JSON.parse(raw) as DemoUser) : null;
    } catch {
      cachedUser = null;
    }
  }

  return cachedUser;
}

export function useDemoUser() {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}

export function saveDemoUser(user: DemoUser) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(user));
    emit();
  } catch {
    /* storage unavailable — the dashboard falls back to a generic name */
  }
}

export function clearDemoUser() {
  try {
    window.localStorage.removeItem(KEY);
    emit();
  } catch {
    /* nothing to clear */
  }
}
