"use client";

import { useEffect, useRef } from "react";
import { loadMotion, prefersReducedMotion, whenReady } from "@/lib/env";

/**
 * Counts up the leading number in a real value (e.g. "120+" or "4.9") when it
 * scrolls into view. The final value is in the HTML, so no-JS and reduced
 * motion users (and crawlers) always see the real number.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^(\D*)([\d,.]+)(.*)$/);
    if (!el || !m || prefersReducedMotion()) return;
    const [, pre, num, post] = m;
    const target = Number(num.replace(/,/g, ""));
    const decimals = num.includes(".") ? num.split(".")[1].length : 0;
    const fmt = (v: number) =>
      pre + v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + post;
    let kill: (() => void) | undefined;
    let cancelled = false;

    whenReady().then(loadMotion).then(({ gsap }) => {
      if (cancelled) return;
      const state = { v: 0 };
      const tween = gsap.to(state, {
        v: target,
        duration: 1.2,
        ease: "expo.out",
        onUpdate: () => {
          el.textContent = fmt(state.v);
        },
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
      kill = () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        el.textContent = value;
      };
    });

    return () => {
      cancelled = true;
      kill?.();
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
