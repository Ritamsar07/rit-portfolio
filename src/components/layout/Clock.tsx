"use client";

import { useEffect, useState } from "react";
import { whenIdle } from "@/lib/env";

/**
 * Live local time. Reads the clock only in the browser (after mount) so the
 * prerendered HTML is stable and there is no hydration mismatch. The formatter
 * is created in idle time: `Intl.DateTimeFormat` with a time zone loads ICU
 * data synchronously and cost ~250 ms on a throttled phone during hydration.
 */
export function Clock({ timeZone, label }: { timeZone: string; label: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    let id: number | undefined;
    let cancelled = false;
    whenIdle(() => {
      if (cancelled) return;
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      const tick = () => setTime(fmt.format(new Date()));
      tick();
      id = window.setInterval(tick, 15_000);
    }, 3000);
    return () => {
      cancelled = true;
      if (id) window.clearInterval(id);
    };
  }, [timeZone]);

  return (
    <span className="tabular-nums">
      {/* Reserve width so nothing shifts when the time appears */}
      <time suppressHydrationWarning className="inline-block min-w-[5ch]">
        {time ?? "--:--"}
      </time>{" "}
      {label}
    </span>
  );
}
