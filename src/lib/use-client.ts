"use client";

import * as React from "react";
import { detectIsMac } from "@/lib/shortcuts";

const emptySubscribe = () => () => {};

/** Returns false during SSR/hydration and true once mounted on the client. */
export function useIsMounted(): boolean {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

/** Hydration-safe platform detection for keyboard shortcut hints. */
export function useIsMac(): boolean {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => detectIsMac(),
    () => false
  );
}
