"use client";

import { useEffect } from "react";
import { loadMotion, prefersReducedMotion, setLenis, whenReady } from "@/lib/env";

/**
 * One loop for everything: Lenis -> ScrollTrigger -> WebGL, all on gsap.ticker.
 * GSAP and Lenis load after hydration, when the browser is idle, so they never
 * delay the page becoming interactive. With reduced motion there is no smooth
 * scroll; native scrolling drives ScrollTrigger.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) {
      document.documentElement.dataset.motion = "reduced";
      return;
    }
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    whenReady().then(async () => {
      const [{ gsap, ScrollTrigger }, { default: Lenis }] = await Promise.all([
        loadMotion(),
        import("lenis"),
      ]);
      if (cancelled) return;
      document.documentElement.dataset.motion = "full";

      const lenis = new Lenis({ lerp: 0.1, anchors: true, autoRaf: false, stopInertiaOnNavigate: true });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      cleanup = () => {
        gsap.ticker.remove(raf);
        lenis.destroy();
        setLenis(null);
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return <>{children}</>;
}
