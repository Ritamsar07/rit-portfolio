"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { Monogram } from "./Nav";
import styles from "./intro.module.css";

export function SiteIntro() {
  const curtain = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = curtain.current;
    if (!element) return;
    const listeners = new AbortController();
    const close = () => {
      element.hidden = true;
      listeners.abort();
    };

    // Preserve deep links and restored scroll positions. The root layout stays
    // mounted between routes, so normal navigation never replays the intro.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (location.hash || window.scrollY > 0 || reduced.matches || getComputedStyle(element).visibility === "hidden") {
      close();
      return;
    }

    const options = { signal: listeners.signal };
    reduced.addEventListener("change", close, options);
    element.addEventListener("animationstart", event => {
      if (event.target === element) element.dataset.revealing = "";
    }, options);
    element.addEventListener("animationend", event => {
      if (event.target === element) close();
    }, options);
    for (const event of ["keydown", "focusin", "wheel", "touchmove", "pointerdown", "pagehide", "popstate"]) {
      window.addEventListener(event, close, { passive: true, ...options });
    }
    return () => listeners.abort();
  }, []);

  return (
    <div id="site-intro" className={styles.intro} ref={curtain} aria-hidden="true">
      <div className={styles.signature}>
        <span>Ritam</span>
        <div className={styles.aperture}>
          <div className={styles.posters}>
            <Image alt="" src="/film/sam-studio.webp" fill unoptimized loading="eager" />
            <Image alt="" src="/film/gaming-lounge.webp" fill unoptimized loading="eager" />
            <Image alt="" src="/work/dragon-king-shotokan/mobile.webp" fill sizes="240px" loading="eager" />
            <Image alt="" src="/film/evermore-ridge.webp" fill unoptimized loading="eager" />
            <div className={styles.monogram}>
              <Monogram />
            </div>
          </div>
        </div>
        <span>Sarkar</span>
      </div>
    </div>
  );
}
