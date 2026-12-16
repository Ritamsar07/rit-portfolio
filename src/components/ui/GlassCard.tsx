"use client";

import { useEffect, useRef } from "react";
import { isFinePointer, prefersReducedMotion } from "@/lib/env";

/**
 * Glass card with a gentle 3D tilt and a light that follows the cursor.
 * Only sets CSS variables (transform + a gradient position); no layout work.
 * Plain card on touch devices and with reduced motion.
 */
export function GlassCard({
  children,
  className = "",
  max = 6,
  as: Tag = "article",
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  /** Max tilt in degrees. */
  max?: number;
  as?: "article" | "div";
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.dataset.active = "true";
        el.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
        el.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
        el.style.setProperty("--mx", `${x * 100}%`);
        el.style.setProperty("--my", `${y * 100}%`);
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      el.dataset.active = "false";
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [max]);

  return (
    <Tag ref={ref as React.Ref<HTMLDivElement>} className={`glass card-3d ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
