import { site } from "@/content/site";
import { seoProjects, websiteProjects } from "@/content/projects";
import { isPlaceholder } from "@/content/types";

/**
 * llms.txt: a plain-text summary of the site for language models (GEO).
 * Built from the same typed content as the pages, so it never drifts, and it
 * states only verified facts (no placeholders, no metrics).
 */
export function GET() {
  const base = site.url.replace(/\/$/, "");
  const email = isPlaceholder(site.contact.email) ? null : site.contact.email;
  const line = (p: (typeof websiteProjects)[number]) =>
    `- [${p.name}](${base}/work/${p.slug}): ${p.summary} Sector: ${p.sector}. Stack: ${p.stack.join(", ")}. Live site: ${p.liveUrl}`;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.name} is a freelance web developer and SEO, AEO and GEO specialist based in ${site.location.country}. He designs and builds fast websites (Next.js, React, WordPress, WooCommerce, hand-written HTML, CSS and JavaScript) and does search, answer-engine and generative-engine optimisation for businesses and agencies.`,
    "",
    "## What he does",
    "- Website design and development: responsive sites, hand-coded or on Next.js, WordPress, WooCommerce and similar platforms.",
    "- SEO: technical, on-page and local SEO.",
    "- AEO (answer engine optimisation) and GEO (generative engine optimisation): clear answers, structured data and content that AI tools can read and cite.",
    "",
    "## Websites he designed and built",
    ...websiteProjects.map(line),
    "",
    "## SEO, AEO and GEO work",
    ...seoProjects.map(line),
    "",
    "## Contact",
    `- Contact page: ${base}/contact`,
    ...(email ? [`- Email: ${email}`] : []),
    `- WhatsApp and phone: ${site.contact.phoneDisplay}`,
    `- Time zone: ${site.location.timeZoneLabel} (UTC+5:30)`,
    `- GitHub: ${site.social.github}`,
    `- LinkedIn: ${site.social.linkedin}`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
