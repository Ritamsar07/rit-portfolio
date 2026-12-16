"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Shows the path the visitor asked for (client only; the 404 HTML is static). */
export function RequestedPath() {
  const path = useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => "",
  );
  return <span className="text-bone">{path || "/…"}</span>;
}
