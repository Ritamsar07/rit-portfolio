"use client";

import { useEffect, useRef } from "react";
import { isFinePointer, loadMotion, prefersReducedMotion, whenIdle } from "@/lib/env";

/**
 * Desktop-only cursor: a glowing dot that opens into a ring over links and
 * buttons, and into a "View" disc over project cards (`data-cursor="view"`).
 * The native cursor stays visible, so nothing breaks if this fails.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;
    let off: (() => void) | undefined;
    let cancelled = false;

    whenIdle(async () => {
      const { gsap } = await loadMotion();
      if (cancelled) return;
      el.style.display = "block";
      el.style.opacity = "0"; // hidden until the pointer actually moves
      const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "expo.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "expo.out" });
      let seen = false;
      const move = (e: PointerEvent) => {
        if (!seen) {
          seen = true;
          gsap.set(el, { x: e.clientX, y: e.clientY });
          el.style.opacity = "1";
        }
        xTo(e.clientX);
        yTo(e.clientY);
        const target = e.target as Element | null;
        const mode = target?.closest("[data-cursor=view]")
          ? "view"
          : target?.closest("a, button, [role=button], input, textarea, select, label, summary")
            ? "link"
            : "idle";
        if (el.dataset.mode !== mode) el.dataset.mode = mode;
      };
      const hide = () => (el.style.opacity = "0");
      const show = () => (el.style.opacity = seen ? "1" : "0");
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerleave", hide);
      document.addEventListener("pointerenter", show);
      off = () => {
        window.removeEventListener("pointermove", move);
        document.removeEventListener("pointerleave", hide);
        document.removeEventListener("pointerenter", show);
      };
    });

    return () => {
      cancelled = true;
      off?.();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" data-mode="idle" className="cursor pointer-events-none fixed left-0 top-0 z-70 hidden">
      <span className="cursor-dot">
        <span className="cursor-label">View</span>
      </span>
    </div>
  );
}
