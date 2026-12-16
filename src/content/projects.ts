import { TODO, type Project } from "./types";

/**
 * Project list = exactly Ritam's list (16 Dec 2026, revision 5):
 *  - Websites he made: Kanyakunj, Sam Studio, gaming café, PCNC, Dragon King Shotokan.
 *  - SEO, AEO & GEO work: Melbourne 13 Taxi, Hamilton Piano Co, Evermore Ridge,
 *    North West Melbourne Taxi.
 *
 * Our copy never states a client location: `sector` is industry only.
 * Stacks are verified from the live sites. No numbers until Ritam supplies them.
 */

const BUILD_ROLE = "Design and development";
const SEO_ROLE = "SEO, AEO and GEO";

export const projects: Project[] = [
  // ---------------- Websites ----------------
  {
    slug: "kanyakunj",
    name: "Kanyakunj",
    kind: "build",
    sector: "E-commerce · ethnic wear",
    summary: "Online store for a women's ethnic-wear label, with a headless Next.js front end on a WooCommerce back end.",
    stack: ["Next.js (App Router)", "WordPress", "WooCommerce", "Razorpay"],
    role: BUILD_ROLE,
    liveUrl: "https://kanyakunj.com/",
    featured: true,
    images: {
      desktop: "/work/kanyakunj/desktop.webp",
      mobile: "/work/kanyakunj/mobile.webp",
      alt: "Kanyakunj home page: three-panel hero with the headline 'Everyday, beautifully.' and a Shop the Sale button",
    },
    problem: TODO("What the client needed before the project"),
    approach: [TODO("What Ritam did, step by step")],
    results: [],
    permission: TODO("Client permission to feature Kanyakunj"),
    launchNotes: [
      "Fix the 8 products that show a price of ₹1 before featuring.",
      "Add canonical, Open Graph, Product schema, robots.txt and sitemap.xml.",
    ],
  },
  {
    slug: "sam-studio",
    name: "Sam Studio",
    kind: "build",
    sector: "Hair studio & aesthetic clinic",
    summary: "Designed and hand-coded a responsive, booking-focused website for a hair studio, with a treatment explorer.",
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    role: BUILD_ROLE,
    liveUrl: "https://sam-studio-eight.vercel.app/",
    featured: true,
    images: {
      desktop: "/work/sam-studio/desktop.webp",
      mobile: "/work/sam-studio/mobile.webp",
      alt: "Sam Studio home page: full-width portrait hero with the headline 'Real skin. Real results.' and a Book Appointment button",
    },
    problem: TODO("What the client needed"),
    approach: [TODO("What Ritam did")],
    results: [],
    permission: TODO("Client permission to feature Sam Studio"),
  },
  {
    slug: "gaming-lounge",
    name: "Gaming Lounge",
    shortName: "Gaming Lounge",
    kind: "concept",
    sector: "Gaming café & lounge",
    summary: "A scroll-driven 3D tour of a gaming café and lounge, with flip cards, live opening hours and a booking flow.",
    stack: ["Next.js (App Router)", "Three.js", "Lenis", "Tailwind CSS"],
    role: BUILD_ROLE,
    liveUrl: "https://gaming-cafe-phi.vercel.app/",
    featured: true,
    images: {
      desktop: "/work/gaming-lounge/desktop.webp",
      mobile: "/work/gaming-lounge/mobile.webp",
      alt: "Gaming lounge website: an isometric 3D model of the lounge behind the headline 'Game hard. Sip slow.'",
    },
    problem: TODO("Why the gaming lounge site was built (client or concept?)"),
    approach: [TODO("How the 3D tour was built")],
    results: [],
    permission: "granted",
    launchNotes: [
      "The live site still shows '[CAFE NAME]', '[CITY]', placeholder reviews and a developer note. Replace them before sharing the portfolio.",
    ],
  },
  {
    slug: "pcnc",
    name: "PCNC Private Limited",
    kind: "build",
    sector: "Internet & network services",
    summary: "Corporate website for an internet and network services provider: fibre broadband, enterprise networking and coverage.",
    stack: ["HTML", "CSS", "JavaScript", "Netlify"],
    role: BUILD_ROLE,
    liveUrl: "https://fancy-scone-8f306b.netlify.app/",
    featured: true,
    images: {
      desktop: "/work/pcnc/desktop.webp",
      mobile: "/work/pcnc/mobile.webp",
      alt: "PCNC home page: dark network-themed hero about high-speed fibre connectivity with a stats card",
    },
    problem: TODO("What PCNC needed"),
    approach: [TODO("What Ritam did")],
    results: [],
    permission: TODO("Client permission to feature PCNC"),
    launchNotes: ["Remove the Netlify badge and compress the 6.4 MB of images first."],
  },
  {
    slug: "dragon-king-shotokan",
    name: "Dragon King Shotokan Karate",
    kind: "build",
    sector: "Karate academy",
    summary: "Responsive website for a traditional karate academy: lineage, training, grading and certification.",
    stack: ["HTML", "CSS", "JavaScript", "SportsActivityLocation schema", "Netlify"],
    role: BUILD_ROLE,
    liveUrl: "https://legendary-nougat-3ea026.netlify.app/",
    featured: true,
    images: {
      desktop: "/work/dragon-king-shotokan/desktop.webp",
      mobile: "/work/dragon-king-shotokan/mobile.webp",
      alt: "Dragon King Shotokan Karate home page: maroon hero with the academy's crest and name",
    },
    problem: TODO("What the academy needed"),
    approach: [TODO("What Ritam did")],
    results: [],
    permission: TODO("Client permission to feature Dragon King Shotokan"),
  },

  // ---------------- SEO, AEO & GEO ----------------
  {
    slug: "melbourne-13-taxi",
    name: "Melbourne 13 Taxi Services",
    shortName: "Melbourne 13 Taxi",
    kind: "seo",
    sector: "Taxi & airport transfers",
    summary: "SEO, AEO and GEO work for a taxi company: titles and descriptions, structured data, sitemap and an llms.txt file.",
    stack: ["WordPress", "Elementor", "All in One SEO", "Schema.org", "llms.txt"],
    role: SEO_ROLE,
    liveUrl: "https://melbourne13taxiservices.com/",
    featured: true,
    images: {
      desktop: "/work/melbourne-13-taxi/desktop.webp",
      mobile: "/work/melbourne-13-taxi/mobile.webp",
      alt: "Melbourne 13 Taxi Services home page: hero with the headline about a comfortable taxi trip and a Book Now button",
    },
    problem: TODO("Starting position before the work"),
    approach: [TODO("SEO, AEO and GEO work done")],
    results: [{ label: "Ranking change", value: TODO("Real ranking change") }],
    permission: TODO("Client permission to show this site and any Search Console / GA4 screenshots"),
  },
  {
    slug: "hamilton-piano",
    name: "Hamilton Piano Co",
    kind: "seo",
    sector: "Piano retailer",
    summary: "Ongoing SEO, AEO and GEO work for a piano retailer: LocalBusiness schema, sitemap and an llms.txt file.",
    stack: ["WordPress", "Elementor", "WooCommerce", "Yoast", "llms.txt"],
    role: SEO_ROLE,
    liveUrl: "https://hamiltonpianoco.com/",
    featured: true,
    images: {
      desktop: "/work/hamilton-piano/desktop.webp",
      mobile: "/work/hamilton-piano/mobile.webp",
      alt: "Hamilton Piano Co home page with the headline 'It's time to find your dream piano' and a Search Inventory button",
    },
    problem: TODO("Starting position before the work"),
    approach: [TODO("SEO, AEO and GEO work done")],
    results: [{ label: "Ranking change", value: TODO("Real ranking change") }],
    permission: TODO("Client permission to show this site and any Search Console / GA4 screenshots"),
  },
  {
    slug: "evermore-ridge",
    name: "Evermore Ridge",
    kind: "seo",
    sector: "Wedding & events venue",
    summary: "Ongoing SEO, AEO and GEO work for a wedding venue: structured data, an llms.txt file and answer-ready FAQ content.",
    stack: ["Wix", "LocalBusiness + EventVenue schema", "llms.txt"],
    role: SEO_ROLE,
    liveUrl: "https://www.evermoreridgewv.com/",
    featured: true,
    images: {
      desktop: "/work/evermore-ridge/desktop.webp",
      mobile: "/work/evermore-ridge/mobile.webp",
      alt: "Evermore Ridge home page: venue logo above the heading 'Welcome to Evermore Ridge Venue' and a wedding photo",
    },
    problem: TODO("Starting position before the work"),
    approach: [TODO("SEO, AEO and GEO work done")],
    results: [
      { label: "Ranking change", value: TODO("Real ranking change") },
      { label: "Enquiries", value: TODO("Enquiries or tours booked, if tracked") },
    ],
    permission: TODO("Client permission to show this site and any Search Console / GA4 screenshots"),
    launchNotes: ["Fix the 'Viriginia' typo on the Wix mobile layout first."],
  },
  {
    slug: "nw-melbourne-taxi",
    name: "North West Melbourne Taxi Services",
    shortName: "NW Melbourne Taxi",
    kind: "seo",
    sector: "Taxi & airport transfers",
    summary: "Local SEO and answer-engine work for an airport transfer and taxi service: LocalBusiness and FAQPage schema, FAQ content and llms.txt.",
    stack: ["WordPress", "Elementor", "Yoast", "LocalBusiness + FAQPage schema", "llms.txt"],
    role: SEO_ROLE,
    liveUrl: "https://northwestmelbournetaxiservices.com/",
    featured: true,
    images: {
      desktop: "/work/nw-melbourne-taxi/desktop.webp",
      mobile: "/work/nw-melbourne-taxi/mobile.webp",
      alt: "North West Melbourne Taxi Services home page: hero with the company's headline and a Book Now button",
    },
    problem: TODO("Starting position: rankings, traffic or calls before the work"),
    approach: [TODO("SEO, AEO and GEO work done")],
    results: [
      { label: "Ranking change", value: TODO("Real ranking change") },
      { label: "Search clicks", value: TODO("Search Console clicks, before vs after") },
    ],
    permission: TODO("Client permission to show this site and any Search Console / GA4 screenshots"),
  },
];

export const websiteProjects = projects.filter((p) => p.kind !== "seo");
export const seoProjects = projects.filter((p) => p.kind === "seo");
/** Kept for older imports: every listed project is featured now. */
export const featuredProjects = projects;
export const moreProjects: typeof projects = [];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
