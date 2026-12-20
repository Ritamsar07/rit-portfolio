import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { breadcrumbs } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PageTransition } from "@/components/motion/PageTransition";
import { Clock } from "@/components/layout/Clock";
import { ContactForm } from "@/components/ContactForm";
import { ContactLinks } from "@/components/ui/ContactLinks";
import { site } from "@/content/site";
import { isPlaceholder } from "@/content/types";

export const metadata: Metadata = pageMeta({
  title: "Start a project",
  description:
    "Start a website, SEO, AEO or GEO project with Ritam Sarkar. Reach me by email, WhatsApp or phone.",
  path: "/contact",
});

export default function ContactPage() {
  const email = isPlaceholder(site.contact.email) ? "" : site.contact.email;
  return (
    <PageTransition>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <section className="wrap section inner contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="headline">Let’s talk<span>.</span></h1>
          <p className="intro-copy">Tell me what you’re working on and where you could use a hand.</p>
          <ContactLinks className="direct" />
          <p className="mono">Malda, India · <Clock timeZone={site.location.timeZone} label="IST" /></p>
        </div>
        <div className="message">
          <h2 className="subhead">Start a project</h2>
          <ContactForm email={email} whatsappUrl={site.contact.whatsappUrl} directEmail={!process.env.CONTACT_WEBHOOK_URL} />
        </div>
      </section>
    </PageTransition>
  );
}
