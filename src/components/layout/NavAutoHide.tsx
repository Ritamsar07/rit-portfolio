"use client";

import { useEffect } from "react";

/**
 * Hides the fixed header while scrolling down and brings it back on any upward
 * scroll, near the top, or when something inside it gets keyboard focus.
 * Reads scroll once per frame; only toggles a data attribute (CSS transform).
 */
export function NavAutoHide() {
  useEffect(() => {
    const header = document.getElementById("site-header");
    if (!header) return;
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const down = y > last + 4;
      const up = y < last - 4;
      if (y < 120 || up || header.contains(document.activeElement)) header.dataset.hidden = "false";
      else if (down) header.dataset.hidden = "true";
      last = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const onFocus = () => (header.dataset.hidden = "false");
    window.addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("focusin", onFocus);
    return () => {
      window.removeEventListener("scroll", onScroll);
      header.removeEventListener("focusin", onFocus);
    };
  }, []);
  return null;
}
