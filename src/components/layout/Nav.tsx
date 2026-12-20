"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { Suspense, useSyncExternalStore } from "react";
import { nav, site } from "@/content/site";
import { Arrow } from "@/components/ui/Arrow";

export function Monogram() {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 36" width="64" height="36" fill="currentColor">
      <path fillRule="evenodd" d="M0 35V1h18c9 0 14 4 14 12 0 5-2.8 8.6-8 10.2L33 35H21.4l-8-11H10v11H0Zm10-19h7.7q4 0 4-3.6t-4-3.6H10Z" />
      <path d="M61 11H50.8C50 8.6 48.6 8 45 8c-3.1 0-4.8.8-4.8 2.5 0 1.8 2 2.3 8.6 3.5C58 15.5 62 18 62 24.5 62 32 55.7 36 46 36c-10 0-16.5-4-17.4-12h10.5c.7 2.8 3.5 4 7.3 4 3.6 0 5.4-1.1 5.4-2.8 0-1.9-2.8-2.5-8.2-3.4-9.4-1.6-13.4-4.1-13.4-10.7C30.2 4 36.2 0 45.6 0 55 0 60.4 4.1 61 11Z"/>
    </svg>
  );
}

function Links({ active }: { active?: string }) {
  return (
    <div className="nav-links" data-home={active === "/"}>
      {nav.map(({href,label}) => (
        <Link key={href} href={href} aria-current={href === active ? "page" : undefined}>
          {label}{href === "/contact" && <Arrow angle={-45} size={18} />}
        </Link>
      ))}
    </div>
  );
}

function ActiveLinks() {
  const segment = useSelectedLayoutSegment();
  return <Links active={`/${segment ?? ""}`} />;
}

function subscribeToScroll(update: () => void) {
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  return () => {
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
  };
}

export function Nav() {
  const offset = useSyncExternalStore(subscribeToScroll, () =>
    window.scrollY < 40 ? "top" : window.scrollY < window.innerHeight - 88 ? "hero" : "page",
    () => "top"
  );
  return (
    <header id="site-header" data-scrolled={offset !== "top"} data-offset={offset}>
      <a href="#main" className="skip">Skip to content</a>
      <nav aria-label="Primary" className="masthead wrap mono">
        <Link href="/" aria-label={`${site.name}, home`} className="mark"><Monogram /></Link>
        {site.availability.open && <Link href="/contact" className="availability"><i />Available for work</Link>}
        <Suspense fallback={<Links />}><ActiveLinks /></Suspense>
      </nav>
    </header>
  );
}
