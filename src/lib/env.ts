/** Tiny environment checks with no library imports (safe in any bundle). */
export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/** Minimal Lenis shape used outside the motion chunk (menu scroll lock). */
type LenisLike = { stop(): void; start(): void };
let lenisInstance: LenisLike | null = null;
export function setLenis(instance: LenisLike | null) {
  lenisInstance = instance;
}
export function getLenis() {
  return lenisInstance;
}

type MotionModule = typeof import("./motion");
let motion: Promise<MotionModule> | null = null;

/**
 * Loads GSAP + ScrollTrigger + SplitText on demand (a separate chunk), so they
 * are not parsed or evaluated before the page is interactive.
 */
export function loadMotion(): Promise<MotionModule> {
  if (!motion) {
    motion = import("./motion").then((m) => {
      m.registerGsap();
      return m;
    });
  }
  return motion;
}

/** Runs a callback when the browser is idle (falls back to a short timeout). */
export function whenIdle(cb: () => void, timeout = 1200) {
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(cb, { timeout });
  else window.setTimeout(cb, 200);
}

const INTENT = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"] as const;
let intentPromise: Promise<void> | null = null;

/**
 * Resolves when non-essential work may start: after load + idle on desktop,
 * and additionally after the first scroll/touch/key on touch devices, where
 * nothing animates until the visitor moves anyway. Keeps the main thread free
 * while a phone is still making the page interactive.
 */
export function whenReady(): Promise<void> {
  if (intentPromise) return intentPromise;
  intentPromise = new Promise<void>((resolve) => {
    const afterLoad = () => {
      if (document.readyState === "complete") whenIdle(resolve);
      else window.addEventListener("load", () => whenIdle(resolve), { once: true });
    };
    if (!window.matchMedia("(pointer: coarse)").matches) return afterLoad();
    const go = () => {
      INTENT.forEach((e) => window.removeEventListener(e, go));
      afterLoad();
    };
    INTENT.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
  });
  return intentPromise;
}
