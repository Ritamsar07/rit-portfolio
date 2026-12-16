import { TODO, type Maybe } from "./types";

export const site = {
  name: "Ritam Sarkar",
  role: "Web developer & SEO, AEO, GEO specialist",
  /** Shown in the hero label. */
  shortRole: "Web developer & SEO, AEO, GEO",
  hero: {
    // Chosen by Ritam, 16 Dec 2026 (replaces "Built to load. Built to rank."),
    // from his CV summary: "get found on search and in AI-generated answers
    // and get chosen by the people who land on their site".
    // Revision 5 (Aurora Glass, chosen 16 Dec 2026): gradient on the last two words.
    lines: ["Websites that"],
    emphasis: "get found.",
    sub: "I'm Ritam. I design and build websites, and do SEO, AEO and GEO, so businesses get found on Google and in AI answers.",
  },
  /** Production URL. Used for canonical URLs, sitemap and Open Graph. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ??
    // On Vercel, fall back to the production domain it provides at build time.
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")) as string,
  domain: TODO("Production domain (e.g. ritamsarkar.com)") as Maybe<string>,
  location: {
    country: "India",
    // From Ritam's CV.
    city: "Malda" as Maybe<string>,
    region: "West Bengal",
    timeZone: "Asia/Kolkata",
    timeZoneLabel: "IST",
  },
  availability: {
    // To confirm: is Ritam taking new projects right now?
    open: true,
    label: "Available for new projects",
  },
  contact: {
    // Supplied by Ritam, 15 Dec 2026.
    email: "ritamsarkar495@gmail.com" as Maybe<string>,
    /** Same number for WhatsApp and calls. Display format and E.164 for links. */
    phoneDisplay: "+91 90640 89044",
    phoneE164: "+919064089044",
    whatsapp: "+91 90640 89044" as Maybe<string>,
    whatsappUrl: "https://wa.me/919064089044",
    /** Typical reply time. Placeholder until confirmed. */
    responseTime: TODO("Typical reply time, e.g. 'within one working day'") as Maybe<string>,
  },
  social: {
    github: "https://github.com/Ritamsar07",
    linkedin: "https://www.linkedin.com/in/ritam-sarkar-47275b33b/",
  },
  analytics: {
    ga4MeasurementId: TODO("GA4 measurement ID (G-XXXXXXX)") as Maybe<string>,
    searchConsoleVerification: TODO("Search Console verification token") as Maybe<string>,
  },
  /** Update yearly; kept static so pages stay fully prerendered. */
  copyrightYear: 2026,
} as const;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
