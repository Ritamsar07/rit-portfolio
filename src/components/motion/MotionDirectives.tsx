"use client";

import { useEffect } from "react";
import { loadMotion, prefersReducedMotion, whenReady } from "@/lib/env";

/**
 * Page-level micro-animations, driven by markup instead of per-component code:
 *  - numbered labels like "(02) Services" and [data-scramble] decode in (ScrambleText)
 *  - [data-anim="rise"] items fade up in a stagger as they enter
 *  - [data-anim="chips"] children pop in one after another
 *  - [data-anim="clip"] images reveal with a clip-path wipe
 *  - .marquee tracks speed up with scroll velocity, then ease back
 * Only elements below the fold at setup are animated (no flash of hidden
 * content), text is always present in the HTML, and nothing runs with
 * prefers-reduced-motion. Mounted once per page (inside PageTransition).
 */
export function MotionDirectives() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    whenReady()
      .then(loadMotion)
      .then(({ gsap, ScrollTrigger, SplitText }) => {
        if (cancelled) return;
        const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.95;
        const triggers: { kill(): void }[] = [];
        const ctx = gsap.context(() => {
          // 1. Scramble-in labels
          const labels = Array.from(document.querySelectorAll<HTMLElement>("main .label, main .eyebrow, main [data-scramble]")).filter(
            (el) => (el.hasAttribute("data-scramble") || el.classList.contains("eyebrow") || /^\(\d{2}\)/.test(el.textContent?.trim() ?? "")) && el.children.length === 0 && below(el),
          );
          labels.forEach((el) => {
            const text = el.textContent ?? "";
            el.setAttribute("aria-label", text);
            triggers.push(
              ScrollTrigger.create({
                trigger: el,
                start: "top 92%",
                once: true,
                onEnter: () =>
                  gsap.to(el, {
                    duration: 0.9,
                    ease: "none",
                    scrambleText: { text, chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·", speed: 0.6, revealDelay: 0.15 },
                    onComplete: () => el.removeAttribute("aria-label"),
                  }),
              }),
            );
          });

          // 2. Staggered rise
          const rise = gsap.utils.toArray<HTMLElement>('[data-anim="rise"]').filter(below);
          if (rise.length) {
            gsap.set(rise, { autoAlpha: 0, y: 28 });
            triggers.push(
              ...ScrollTrigger.batch(rise, {
                start: "top 90%",
                once: true,
                onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.08 }),
              }),
            );
          }

          // 3. Chips
          gsap.utils.toArray<HTMLElement>('[data-anim="chips"]').filter(below).forEach((list) => {
            const kids = Array.from(list.children);
            gsap.set(kids, { autoAlpha: 0, y: 10, scale: 0.96 });
            triggers.push(
              ScrollTrigger.create({
                trigger: list,
                start: "top 92%",
                once: true,
                onEnter: () => gsap.to(kids, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: "expo.out", stagger: 0.025 }),
              }),
            );
          });

          // 4a. Headings: words rise out of a line mask and un-blur
          gsap.utils.toArray<HTMLElement>("[data-split]").filter(below).forEach((el) => {
            const split = SplitText.create(el, { type: "lines,words", mask: "lines", aria: "auto", wordsClass: "sw" });
            gsap.set(split.words, { yPercent: 110, filter: "blur(10px)", opacity: 0 });
            triggers.push(
              ScrollTrigger.create({
                trigger: el,
                start: "top 88%",
                once: true,
                onEnter: () =>
                  gsap.to(split.words, {
                    yPercent: 0, filter: "blur(0px)", opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.05,
                    onComplete: () => gsap.set(split.words, { clearProps: "filter" }),
                  }),
              }),
            );
          });

          // 4b. Project cards tilt up out of depth as they enter (scrubbed)
          gsap.utils.toArray<HTMLElement>('[data-anim="card"]').filter(below).forEach((el, i) => {
            gsap.fromTo(
              el,
              { rotateX: 16, y: 90, scale: 0.93, opacity: 0.25, transformPerspective: 1300, transformOrigin: "50% 100%" },
              {
                rotateX: 0, y: 0, scale: 1, opacity: 1, ease: "none",
                scrollTrigger: { trigger: el, start: "top 98%", end: "top 68%", scrub: 0.6 + (i % 2) * 0.25 },
              },
            );
          });

          // 4c. Screenshots drift inside their frames (parallax)
          gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
            gsap.fromTo(el, { yPercent: -5 }, {
              yPercent: 5, ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
            });
          });

          // 4d. Hero copy lifts away as the page scrolls on
          const heroCopy = document.querySelector<HTMLElement>("[data-hero-copy]");
          if (heroCopy) {
            gsap.to(heroCopy, {
              y: -120, opacity: 0, ease: "none",
              scrollTrigger: { trigger: heroCopy.closest("section") ?? heroCopy, start: "top top", end: "bottom 20%", scrub: true },
            });
          }

          // 4e. Chapter statement: words light up with scroll progress
          document.querySelectorAll<HTMLElement>("[data-statement]").forEach((sec) => {
            const words = Array.from(sec.querySelectorAll<HTMLElement>(".w"));
            triggers.push(
              ScrollTrigger.create({
                trigger: sec,
                start: "top 70%",
                end: "bottom 100%",
                onUpdate: (self) => {
                  const lit = Math.round(self.progress * words.length * 1.15);
                  words.forEach((w, k) => w.classList.toggle("on", k < lit));
                },
              }),
            );
          });

          // 4f. Contact glow swells as the panel arrives
          gsap.utils.toArray<HTMLElement>(".cta-glow").forEach((el) => {
            gsap.fromTo(el, { xPercent: -50, yPercent: -38, scale: 0.55, opacity: 0.2 }, {
              xPercent: -50, yPercent: -38, scale: 1.1, opacity: 0.55, ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "center center", scrub: true },
            });
          });

          // 4. Clip-path reveal for screenshots
          gsap.utils.toArray<HTMLElement>('[data-anim="clip"]').filter(below).forEach((el) => {
            gsap.set(el, { clipPath: "inset(12% 0% 12% 0%)", autoAlpha: 0.001 });
            triggers.push(
              ScrollTrigger.create({
                trigger: el,
                start: "top 90%",
                once: true,
                onEnter: () => gsap.to(el, { clipPath: "inset(0% 0% 0% 0%)", autoAlpha: 1, duration: 1.2, ease: "power4.inOut" }),
              }),
            );
          });
        });

        // 5. Marquee reacts to scroll velocity (Web Animations playbackRate)
        const tracks = Array.from(document.querySelectorAll<HTMLElement>(".marquee ul"));
        const anims = tracks.flatMap((t) => t.getAnimations());
        let lastY = window.scrollY;
        let rate = 1;
        const tick = () => {
          const y = window.scrollY;
          const v = Math.min(Math.abs(y - lastY), 120);
          lastY = y;
          const target = 1 + v / 12;
          rate += (target - rate) * 0.08;
          anims.forEach((a) => (a.playbackRate = rate));
        };
        if (anims.length) gsap.ticker.add(tick);

        cleanup = () => {
          if (anims.length) gsap.ticker.remove(tick);
          anims.forEach((a) => (a.playbackRate = 1));
          triggers.forEach((t) => t.kill());
          ctx.revert();
        };
      });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}
