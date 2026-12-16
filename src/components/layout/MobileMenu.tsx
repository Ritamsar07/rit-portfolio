"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getLenis } from "@/lib/env";

type Item = { href: string; label: string };

/** Full-screen menu for phones and small tablets. */
export function MobileMenu({
  items,
  contact,
}: {
  items: readonly Item[];
  contact: { email: string; whatsappUrl: string };
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  // Read the path only when the menu opens (a click), never during prerender:
  // usePathname() in the layout would force dynamic routes out of the static shell.
  const [pathname, setPathname] = useState("");
  const toggle = () => {
    setPathname(window.location.pathname);
    setOpen((v) => !v);
  };

  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      // Keep Tab inside the menu while it is open.
      if (e.key === "Tab" && panel.current) {
        const focusables = [button.current, ...panel.current.querySelectorAll<HTMLElement>("a")].filter(Boolean) as HTMLElement[];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const btn = button.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
      btn?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        className="pill pill-glass relative z-61 !min-h-11 !px-4 !text-[14px] md:hidden"
      >
        {open ? "Close" : "Menu"}
      </button>
      {/* Portal: the nav's backdrop-filter would otherwise trap position:fixed inside it */}
      {open &&
        createPortal(
      <div
        ref={panel}
        id={panelId}
        className="fixed inset-0 z-45 flex flex-col justify-between gap-8 overflow-y-auto bg-ink/95 px-(--gutter) pb-10 pt-[calc(var(--nav-h)+40px)] backdrop-blur-xl md:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="space-y-1">
            {[{ href: "/", label: "Home" }, ...items].map((item, i) => (
              <li key={item.href} className="menu-in" style={{ "--d": `${0.05 * i}s` } as React.CSSProperties}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="flex min-h-14 items-baseline gap-4 text-[clamp(40px,12vw,64px)] font-semibold leading-none tracking-[-0.045em] aria-[current=page]:text-signal"
                >
                  <span className="label w-8">({String(i + 1).padStart(2, "0")})</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-1 text-[15px]">
          <a className="inline-flex min-h-11 items-center text-bone" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <a className="inline-flex min-h-11 items-center text-bone" href={contact.whatsappUrl} target="_blank" rel="noopener">
            WhatsApp ↗
          </a>
        </div>
      </div>,
          document.body,
        )}
    </>
  );
}
