"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Keep the hit area still. Only its children move in perspective. */
export function MotionCard({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = ref.current;
    if (!card) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = matchMedia("(any-hover: hover) and (any-pointer: fine)");
    let pending = 0;
    let x = 0, y = 0;
    const hitArea: HTMLElement = card.closest("a") ?? card;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      card.dataset.entered = "";
      observer.disconnect();
    }, { threshold: .04 });
    observer.observe(card);

    function paint() {
      pending = 0;
      if (!card) return;
      const box = card.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const dx = Math.max(-1, Math.min(1, (x-box.left)*2/box.width - 1));
      const dy = Math.max(-1, Math.min(1, (y-box.top)*2/box.height - 1));
      card.style.setProperty("--dx", dx.toFixed(3));
      card.style.setProperty("--dy", dy.toFixed(3));
      card.dataset.tracking = "";
    }

    function point(event: PointerEvent) {
      if (reduced.matches || !mouse.matches || event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      if (!pending) pending = requestAnimationFrame(paint);
    }

    function reset() {
      cancelAnimationFrame(pending);
      pending = 0;
      card?.removeAttribute("data-tracking");
      card?.style.removeProperty("--dx");
      card?.style.removeProperty("--dy");
    }

    const controller = new AbortController();
    const options = { signal: controller.signal };
    hitArea.addEventListener("pointerenter", point, options);
    hitArea.addEventListener("pointermove", point, options);
    hitArea.addEventListener("pointerleave", reset, options);
    hitArea.addEventListener("pointercancel", reset, options);
    window.addEventListener("blur", reset, options);
    reduced.addEventListener("change", reset, options);
    mouse.addEventListener("change", reset, options);
    return () => {
      reset();
      observer.disconnect();
      controller.abort();
    };
  }, []);

  return <div className={`motion-card ${className}`} ref={ref}>{children}</div>;
}
