import { site } from "@/content/site";
import { isPlaceholder, type Project } from "@/content/types";

/** Structured data (schema.org JSON-LD). Facts only: no ratings, prices or metrics. */

const base = () => site.url.replace(/\/$/, "");
const id = (frag: string) => `${base()}/#${frag}`;
const email = () => (isPlaceholder(site.contact.email) ? undefined : site.contact.email);

export function siteGraph() {
  const url = base();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": id("person"),
        name: site.name,
        jobTitle: site.role,
        url,
        email: email(),
        telephone: site.contact.phoneE164,
        address: { "@type": "PostalAddress", addressLocality: "Malda", addressRegion: "West Bengal", addressCountry: "IN" },
        sameAs: [site.social.github, site.social.linkedin],
        knowsAbout: [
          "Web development",
          "Next.js",
          "React",
          "WordPress",
          "Elementor",
          "WooCommerce",
          "Wix",
          "Search engine optimisation",
          "Local SEO",
          "Answer engine optimisation",
          "Generative engine optimisation",
          "Structured data",
          "Technical SEO",
          "Google Ads",
          "Shopify",
          "Semrush",
          "Artificial intelligence",
          "Machine learning",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": id("business"),
        name: `${site.name}: Web development, SEO, AEO and GEO`,
        url,
        image: `${url}/opengraph-image`,
        email: email(),
        telephone: site.contact.phoneE164,
        founder: { "@id": id("person") },
        address: { "@type": "PostalAddress", addressCountry: "IN" },
        // Target markets from the brief (to confirm with Ritam).
        areaServed: ["IN", "AU", "US", "GB", "CA"].map((c) => ({ "@type": "Country", name: c })),
        knowsLanguage: "en",
        description: "Website design and development, SEO, AEO (answer engine optimisation) and GEO (generative engine optimisation).",
      },
      {
        "@type": "WebSite",
        "@id": id("website"),
        url,
        name: site.name,
        description: "Freelance web developer and SEO, AEO and GEO specialist.",
        inLanguage: "en",
        publisher: { "@id": id("person") },
      },
    ],
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${base()}${it.path}`,
    })),
  };
}

export function caseStudySchema(p: Project) {
  const url = `${base()}/work/${p.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: p.kind === "seo" ? `${p.name}: SEO, AEO and GEO case study` : `${p.name}: website case study`,
    description: p.summary,
    url,
    image: `${base()}${p.images.desktop}`,
    creator: { "@id": id("person") },
    keywords: p.stack.join(", "),
    about: { "@type": "WebSite", name: p.name, url: p.liveUrl },
    inLanguage: "en",
  };
}
