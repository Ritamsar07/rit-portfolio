"use client";

// Heavy motion libraries. Import this module only via `loadMotion()` from
// "@/lib/env" (or from code that is itself lazy-loaded, like the 3D scene).
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

let registered = false;

export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);
  gsap.defaults({ ease: "expo.out", duration: 1 });
  registered = true;
}

export { prefersReducedMotion, isFinePointer, getLenis, setLenis } from "./env";
export { gsap, ScrollTrigger, SplitText };
