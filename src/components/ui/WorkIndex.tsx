"use client";

import { Children, useCallback, useLayoutEffect, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";
import { Arrow } from "./Arrow";
import styles from "./WorkIndex.module.css";

type Entry = Pick<Project, "slug" | "name" | "shortName" | "kind" | "sector" | "summary" | "stack" | "liveUrl">
  & { thumbnail: string };
const roles = { build: "Design & development", concept: "Concept build", seo: "SEO, AEO & GEO" };
const filters = [
  ["all", "All"],
  ["websites", "Websites"],
  ["seo", "SEO, AEO & GEO"],
] as const;
const number = (value: number) => String(value).padStart(2, "0");

// The skip link and "Back to top" also change the hash (#main). Only a filter
// hash or no hash changes the filter; any other hash keeps the current one.
let lastFilter = "all";
function readFilter() {
  const hash = location.hash.slice(1);
  if (!hash || filters.some(([value]) => value === hash)) lastFilter = hash || "all";
  return lastFilter;
}

function ProjectCard({ item, artwork, gallery }: { item: Entry; artwork: ReactNode; gallery: boolean }) {
  return (
    <article className={styles.card}>
      <Link className={styles.cover} href={`/work/${item.slug}`} aria-label={`View ${item.name}`}>
        {artwork}
        {!gallery && (
          <div className={styles.caption}>
            <div>
              <h2>{item.shortName || item.name}</h2>
              <p>{roles[item.kind]}</p>
            </div>
            <Arrow angle={-45} size={30} />
          </div>
        )}
      </Link>
      {gallery && (
        <div className={styles.details}>
          <p className="eyebrow">{roles[item.kind]}</p>
          <h2>{item.name}</h2>
          <p>{item.summary}</p>
          <dl>
            <div><dt className="mono">Sector</dt><dd>{item.sector}</dd></div>
            <div><dt className="mono">Tools</dt><dd>{item.stack.join(", ")}</dd></div>
          </dl>
          <div className={styles.links}>
            <Link href={`/work/${item.slug}`} className="action mono">View project <Arrow /></Link>
            <a href={item.liveUrl} rel="noopener" target="_blank" className="under mono">Live site <Arrow angle={-45} /></a>
          </div>
        </div>
      )}
    </article>
  );
}

export function WorkIndex({ items, children }: { items: Entry[]; children: ReactNode }) {
  const grid = useRef<HTMLDivElement>(null);
  const positions = useRef(new Map<Element, DOMRect>());
  const [gallery, setGallery] = useState(false);
  const [selected, setSelected] = useState("");
  const touch = useRef<{ x: number; y: number } | null>(null);
  const subscribe = useCallback((update: () => void) => {
    const beforeFilter = () => {
      positions.current.clear();
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        for (const card of grid.current?.children ?? []) {
          positions.current.set(card, card.getBoundingClientRect());
        }
      }
      update();
    };
    window.addEventListener("hashchange", beforeFilter);
    return () => window.removeEventListener("hashchange", beforeFilter);
  }, []);
  const hash = useSyncExternalStore(subscribe, readFilter, () => "all");
  const active = filters.find(([value]) => value === hash)?.[0] ?? "all";
  function filter(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    const oldURL = location.href;
    const newURL = event.currentTarget.href;
    if (newURL === oldURL) return;

    // Native fragment jumps drop Next's route state, breaking Back from a case study.
    // pushState keeps that state, but does not emit the usual hashchange notification.
    window.history.pushState(null, "", newURL);
    window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL, newURL }));
  }

  const art = Children.toArray(children);
  const entries = items.map((item, i) => ({ item, artwork: art[i], category: item.kind === "seo" ? "seo" : "websites" }));
  const visible = entries.filter(entry => active === "all" || entry.category === active);
  const index = Math.max(0, visible.findIndex(({ item }) => item.slug === selected));
  function step(by: number) {
    setSelected(visible[(index + by + visible.length) % visible.length].item.slug);
  }

  // Move retained projects from their old positions when filtering the grid.
  useLayoutEffect(() => {
    const previous = positions.current;
    if (!previous.size) return;
    const transitions: Animation[] = [];
    for (const card of grid.current?.children ?? []) {
      const from = previous.get(card);
      if (!from) continue;
      const to = card.getBoundingClientRect();
      const dx = from.left - to.left, dy = from.top - to.top;
      if (!dx && !dy) continue;
      transitions.push(card.animate([
        { transform: `translate(${dx}px,${Math.sign(dy) * Math.min(Math.abs(dy), 140)}px)`, opacity: .45 },
        { transform: "translate(0,0)", opacity: 1 },
      ], { duration: 580, easing: "cubic-bezier(.2,.8,.2,1)" }));
    }
    previous.clear();
    return () => transitions.forEach(animation => animation.cancel());
  }, [active]);

  return (
    <div className={styles.collection} onKeyDown={event => {
      if (!gallery || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        step(event.key === "ArrowRight" ? 1 : -1);
      }
    }}>
      <header className={styles.toolbar}>
        <h1>Work<span>.</span></h1>
        <nav className={`${styles.filters} mono`} aria-label="Filter projects">
          {filters.map(([value, title]) => (
            <a key={value} href={`#${value}`} onClick={filter} aria-current={value === active ? "true" : undefined}>
              {title}<sup>{value === "all" ? entries.length : entries.filter(x => x.category === value).length}</sup>
            </a>
          ))}
        </nav>
        <div className={`${styles.views} mono`} role="group" aria-label="Project view">
          <button aria-pressed={!gallery} onClick={() => setGallery(false)}>
            <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M0 0h7v7H0zM9 0h7v7H9zM0 9h7v7H0zM9 9h7v7H9z"/>
            </svg>
            Grid
          </button>
          <button aria-pressed={gallery} onClick={() => setGallery(true)}>
            <svg width="21" height="17" viewBox="0 0 21 17" fill="currentColor" aria-hidden="true">
              <path d="M0 3h2v11H0zm4-2h13v15H4zm15 2h2v11h-2z"/>
            </svg>
            Gallery
          </button>
        </div>
      </header>

      {gallery ? (
        <div className={styles.gallery} role="region" aria-label="Project gallery" aria-roledescription="carousel">
          <div className={styles.rail}>
            <button aria-label="Previous project" onClick={() => step(-1)}><Arrow angle={180} size={26} /></button>
            <div className={styles.thumbs}>
              {visible.map(({ item }, i) => (
                <button key={item.slug} onClick={() => setSelected(item.slug)}
                  aria-label={`Show ${item.name}`} aria-current={i === index ? "true" : undefined}>
                  <Image src={item.thumbnail} alt="" width={144} height={90} sizes="100px" loading="eager" />
                </button>
              ))}
            </div>
            <button aria-label="Next project" onClick={() => step(1)}><Arrow size={26} /></button>
          </div>
          <div onTouchStart={event => {
            const start = event.touches[0];
            touch.current = event.touches.length === 1 ? { x: start.clientX, y: start.clientY } : null;
          }} onTouchEnd={event => {
            if (!touch.current) return;
            const end = event.changedTouches[0];
            const dx = end.clientX - touch.current.x, dy = end.clientY - touch.current.y;
            if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) step(dx < 0 ? 1 : -1);
            touch.current = null;
          }}>
            <p className={`${styles.counter} mono`} aria-live="polite" aria-atomic="true">
              {number(index + 1)} / {number(visible.length)}
              <span className="sr-only"> {visible[index].item.name}</span>
            </p>
            <ProjectCard key={visible[index].item.slug} {...visible[index]} gallery />
          </div>
        </div>
      ) : (
        <div className={styles.grid} ref={grid} aria-live="polite">
          {visible.map(entry => <ProjectCard key={entry.item.slug} {...entry} gallery={false} />)}
        </div>
      )}
    </div>
  );
}
