"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { isFinePointer, loadMotion, prefersReducedMotion } from "@/lib/env";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  className?: string;
};

const variants = {
  primary: "pill pill-primary",
  ghost: "pill pill-glass",
};

/** Magnetic on desktop with a fine pointer; a plain link everywhere else. */
export function Button({ href, children, variant = "primary", external, className = "" }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;
    let off: (() => void) | undefined;
    let cancelled = false;
    // GSAP loads on first hover, not on page load.
    const arm = async () => {
      el.removeEventListener("pointerenter", arm);
      const { gsap } = await loadMotion();
      if (cancelled) return;
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "expo.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "expo.out" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      off = () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    };
    el.addEventListener("pointerenter", arm);
    return () => {
      cancelled = true;
      el.removeEventListener("pointerenter", arm);
      off?.();
    };
  }, []);

  const cls = `${variants[variant]} ${className}`;
  const content = <><span>{children}</span><span aria-hidden="true" className="pill-arrow">{external ? "↗" : "→"}</span></>;

  if (external) {
    return (
      <a ref={ref} href={href} className={cls} target="_blank" rel="noopener">
        {content}
      </a>
    );
  }
  return (
    <Link ref={ref} href={href} className={cls}>
      {content}
    </Link>
  );
}
