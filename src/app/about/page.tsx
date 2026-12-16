import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { breadcrumbs } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { GlassCard } from "@/components/ui/GlassCard";
import { site } from "@/content/site";
import { about } from "@/content/home";

export const metadata: Metadata = pageMeta({
  title: "About Ritam Sarkar",
  description:
    "Ritam Sarkar is a web developer and search engine optimiser from India working across SEO, AEO and GEO, and a B.Tech student in AI & Machine Learning.",
  path: "/about",
});

/** What Ritam does, in three plain lines (not a services menu). */
const focus = [
  {
    title: "Design & build",
    body: "Responsive websites, hand-coded or on WordPress, Shopify and similar platforms. Fast on phones and easy to update.",
  },
  {
    title: "SEO",
    body: "Technical, on-page and local SEO, so the right people find the site on Google.",
  },
  {
    title: "AEO & GEO",
    body: "Clear answers, structured data and content that answer engines and AI tools can read, trust and quote.",
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <PageHeader
        label="About"
        title="Design, code and"
        emphasis="search."
        intro={`I'm ${site.name}, based in ${about.location}. I build websites and do SEO, AEO and GEO, so businesses get found and get chosen.`}
      />

      <section aria-labelledby="story-title" className="container-x py-[clamp(48px,9vh,110px)]">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 id="story-title" className="eyebrow md:col-span-3 md:self-start">
            In my words
          </h2>
          <div className="space-y-6 text-[clamp(20px,1.8vw,26px)] leading-[1.5] tracking-[-0.01em] md:col-span-8 md:col-start-5">
            <p>{about.short}</p>
            <p className="text-muted">{about.study}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="focus-title" className="container-x py-[clamp(48px,9vh,110px)]">
        <h2 id="focus-title" className="h-section max-w-[18ch]" data-split>
          What I <em>work on.</em>
        </h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {focus.map((f, i) => (
            <li key={f.title} data-anim="rise">
              <GlassCard as="div" className="h-full p-7 md:p-8">
                <p className="font-mono text-[13px] text-signal">0{i + 1}</p>
                <h3 className="mt-6 text-[clamp(24px,2vw,30px)] font-semibold tracking-[-0.03em]">{f.title}</h3>
                <p className="mt-3 text-muted">{f.body}</p>
              </GlassCard>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="skills-title" className="container-x py-[clamp(48px,9vh,110px)]">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 id="skills-title" className="eyebrow md:col-span-3 md:self-start">
            Skills &amp; tools
          </h2>
          <div className="grid gap-10 md:col-span-8 md:col-start-5">
            {[
              { title: "Technical", items: about.skills.technical },
              { title: "Working with clients", items: about.skills.functional },
            ].map((group) => (
              <div key={group.title}>
                <h3 className="mb-4 text-[17px] font-semibold">{group.title}</h3>
                <ul className="flex flex-wrap gap-2" data-anim="chips">
                  {group.items.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="edu-title" className="container-x py-[clamp(48px,9vh,110px)]">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 id="edu-title" className="eyebrow md:col-span-3 md:self-start">
            Education
          </h2>
          <GlassCard as="div" max={3} className="p-7 md:col-span-8 md:col-start-5 md:p-9">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="text-[clamp(22px,2vw,28px)] font-semibold tracking-[-0.03em]">{about.education.school}</h3>
              <p className="label">{about.education.period}</p>
            </div>
            <p className="mt-2 text-muted">{about.education.degree}</p>
          </GlassCard>
        </div>
      </section>

      <section aria-labelledby="elsewhere-title" className="container-x py-[clamp(40px,7vh,90px)]">
        <div className="grid gap-8 md:grid-cols-12">
          <h2 id="elsewhere-title" className="eyebrow md:col-span-3 md:self-center">
            Elsewhere
          </h2>
          <ul className="flex flex-wrap gap-3 md:col-span-8 md:col-start-5">
            {[
              { href: site.social.github, label: "GitHub" },
              { href: site.social.linkedin, label: "LinkedIn" },
            ].map((l) => (
              <li key={l.label}>
                <a href={l.href} rel="me noopener" target="_blank" className="pill pill-glass">
                  {l.label} <span aria-hidden="true" className="pill-arrow">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBlock />
    </PageTransition>
  );
}
