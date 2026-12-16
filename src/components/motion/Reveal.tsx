"use client";

import { useEffect, useRef } from "react";
import { loadMotion, prefersReducedMotion, whenReady } from "@/lib/env";

type Props = {
  as?: "h2" | "h3" | "p" | "div";
  className?: string;
  children: React.ReactNode;
  id?: string;
};

/**
 * Line-masked reveal on scroll. Text is fully visible in the HTML (good for
 * SEO and no-JS); the split is aria-safe (SplitText `aria: "auto"`), so screen
 * readers hear the sentence once, not the duplicated line spans. GSAP loads
 * lazily; headings already on screen by then are left alone (no flash).
 */
export function Reveal({ as: Tag = "h2", className, children, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let revert: (() => void) | undefined;
    let cancelled = false;

    whenReady().then(loadMotion).then(({ gsap, SplitText }) => {
      if (cancelled) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      let split: InstanceType<typeof SplitText> | null = null;
      const ctx = gsap.context(() => {
        split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          aria: "auto",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              stagger: 0.08,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
            }),
        });
      }, el);
      revert = () => {
        ctx.revert();
        split?.revert();
      };
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <Tag ref={ref as never} className={className} id={id}>
      {children}
    </Tag>
  );
}
