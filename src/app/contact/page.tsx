import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { breadcrumbs } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { site } from "@/content/site";
import { isPlaceholder } from "@/content/types";

export const metadata: Metadata = pageMeta({
  title: "Contact: start a project",
  description:
    "Start a website, SEO, AEO or GEO project with Ritam Sarkar. Send a message, email or WhatsApp; you get a short written plan in reply.",
  path: "/contact",
});

export default function ContactPage() {
  const email = isPlaceholder(site.contact.email) ? "" : site.contact.email;
  return (
    <PageTransition>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <PageHeader
        label="Contact"
        title="Start a"
        emphasis="project."
        intro="Tell me about your business and what you need: a new website, better rankings, or both. I'll reply with a clear next step."
      />
      <section aria-label="Contact" className="container-x grid gap-6 pb-[clamp(40px,8vh,96px)] md:grid-cols-12">
        <div className="glass p-6 md:col-span-8 md:p-10">
          <h2 className="mb-8 text-[22px] font-semibold tracking-[-0.02em]">Send a message</h2>
          <ContactForm email={email} whatsappUrl={site.contact.whatsappUrl} />
        </div>
        <aside className="glass flex flex-col p-6 md:col-span-4 md:p-8" aria-labelledby="direct-title">
          <h2 id="direct-title" className="mb-6 text-[22px] font-semibold tracking-[-0.02em]">Or reach me directly</h2>
          <ContactLinks />
          <div className="mt-8 flex flex-wrap gap-2">
            <a href={site.contact.whatsappUrl} target="_blank" rel="noopener" className="pill pill-glass">
              WhatsApp <span aria-hidden="true" className="pill-arrow">↗</span>
              <span className="sr-only">(opens WhatsApp)</span>
            </a>
          </div>
          <p className="mt-auto pt-10 text-[15px] text-muted">
            Based in {site.location.region}, {site.location.country} ({site.location.timeZoneLabel}, UTC+5:30). Working with clients anywhere.
            {!isPlaceholder(site.contact.responseTime) && <> Typical reply time: {site.contact.responseTime}</>}
          </p>
        </aside>
      </section>
    </PageTransition>
  );
}
