import Link from "next/link";
import { nav, site } from "@/content/site";
import { ContactLinks } from "@/components/ui/ContactLinks";

export function Footer() {
  return (
    <footer className="relative mt-[clamp(40px,8vh,96px)] border-t border-line">
      <div className="container-x grid gap-12 py-[clamp(56px,9vh,104px)] md:grid-cols-2 lg:grid-cols-12">
        <div className="md:col-span-2 lg:col-span-5">
          <p className="text-[clamp(26px,2.6vw,38px)] font-semibold leading-[1.1] tracking-[-0.035em]">
            Websites that <span className="grad-text">get found.</span>
          </p>
          <p className="mt-4 max-w-[38ch] text-muted">
            Web design, development, SEO, AEO and GEO. Working with businesses anywhere, from {site.location.region}, India.
          </p>
        </div>
        <nav aria-label="Footer" className="lg:col-span-3">
          <p className="label mb-4">Pages</p>
          <ul className="grid gap-1">
            {[{ href: "/", label: "Home" }, ...nav].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-draw inline-flex min-h-11 items-center">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-4">
          <p className="label mb-4">Contact</p>
          <ContactLinks />
        </div>
      </div>
      <div className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-[13.5px] text-muted">
        <span>
          © {site.copyrightYear} {site.name}
        </span>
        <span className="flex gap-5">
          <a className="link-draw inline-flex min-h-11 items-center" href={site.social.github} target="_blank" rel="noopener">
            GitHub ↗
          </a>
          <a className="link-draw inline-flex min-h-11 items-center" href={site.social.linkedin} target="_blank" rel="noopener">
            LinkedIn ↗
          </a>
          <a className="link-draw inline-flex min-h-11 items-center" href="#main">
            Back to top ↑
          </a>
        </span>
      </div>
    </footer>
  );
}
