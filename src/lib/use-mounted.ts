"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** True only after hydration, without triggering an extra render pass. */
export function useMounted() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
