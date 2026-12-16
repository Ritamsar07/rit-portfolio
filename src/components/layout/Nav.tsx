import Link from "next/link";
import { nav, site } from "@/content/site";
import { isPlaceholder } from "@/content/types";
import { MobileMenu } from "./MobileMenu";
import { NavAutoHide } from "./NavAutoHide";

/** Floating glass pill nav: logo, three links, one CTA. */
export function Nav() {
  const email = isPlaceholder(site.contact.email) ? "" : site.contact.email;

  return (
    <header
      id="site-header"
      className="fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-expo-out data-[hidden=true]:-translate-y-[130%]"
      style={{ viewTransitionName: "site-header" }}
    >
      <NavAutoHide />
      <a
        href="#main"
        className="sr-only z-70 rounded-full bg-bone px-4 py-3 text-sm font-medium !text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-3"
      >
        Skip to content
      </a>
      <div className="gutter pt-3 md:pt-4">
        <nav
          aria-label="Primary"
          className="glass mx-auto flex h-[60px] max-w-[1180px] items-center justify-between gap-4 !rounded-full pl-3 pr-2"
        >
          <Link href="/" className="relative z-61 flex min-h-11 items-center gap-2.5" aria-label={`${site.name}, home`}>
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-full text-[13px] font-semibold text-ink"
              style={{ background: "var(--aurora)" }}
            >
              RS
            </span>
            <span aria-hidden="true" className="text-[15px] font-semibold tracking-[-0.02em]">
              {site.name}
            </span>
          </Link>

          <ul className="hidden items-center gap-1 text-[14.5px] md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-full px-4 text-muted transition-colors duration-300 hover:bg-white/5 hover:text-bone"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="relative z-61 flex items-center gap-2">
            {site.availability.open && (
              <span className="hidden items-center gap-2 pr-2 text-[13px] text-muted lg:inline-flex">
                <span aria-hidden="true" className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-teal" />
                </span>
                Available
              </span>
            )}
            <Link href="/contact" className="pill pill-primary hidden !min-h-11 !px-5 !text-[14px] sm:inline-flex">
              Start a project
            </Link>
            <MobileMenu items={nav} contact={{ email, whatsappUrl: site.contact.whatsappUrl }} />
          </div>
        </nav>
      </div>
    </header>
  );
}
