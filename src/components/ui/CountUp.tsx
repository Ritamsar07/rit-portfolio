"use client";

import { useEffect, useRef } from "react";

/** Keep the supplied value in the markup. Animate only numeric results, once. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    const match = value.match(/^(\D*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || !match || reduced.matches) return;

    const [, prefix, number, suffix] = match;
    const target = Number(number.replaceAll(",", ""));
    const decimals = number.split(".")[1]?.length ?? 0;
    if (!Number.isFinite(target) || decimals > 20) return;
    const format = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals, maximumFractionDigits: decimals,
    });

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.max(0, (now - start) / 1200);
        if (t >= 1 || reduced.matches) {
          element.textContent = value;
          return;
        }
        const count = target * (1 - 2 ** (-10 * t));
        element.textContent = prefix + format.format(count) + suffix;
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { rootMargin: "0px 0px -10% 0px" });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = value;
    };
  }, [value]);

  return <span ref={ref} className="tabular-nums">{value}</span>;
}
