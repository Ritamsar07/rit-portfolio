import type { Metadata } from "next";
import Link from "next/link";
import { RequestedPath } from "@/components/RequestedPath";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
  // Do not inherit the home page canonical.
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <div className="pattern">
      <section className="wrap section inner missing">
        <p className="eyebrow">Error 404</p>
        <h1 className="headline">Page not found<span>.</span></h1>
        <p className="intro-copy">There’s no page at <RequestedPath />.</p>
        <Link href="/" className="action mono">Back home <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  );
}
