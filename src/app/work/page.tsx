import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { breadcrumbs } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { seoProjects, websiteProjects } from "@/content/projects";

export const metadata: Metadata = pageMeta({
  title: "Work: websites and SEO, AEO, GEO projects",
  description:
    "Websites designed and built on Next.js, WordPress and hand-written HTML, CSS and JavaScript, plus SEO, AEO and GEO work for service businesses.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <PageTransition>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }])} />
      <PageHeader
        label="Portfolio"
        title="Selected"
        emphasis="work."
        intro="Websites I designed and built, and sites I optimised for Google, answer engines and AI assistants. Open any project for the stack and a link to the live site."
      >
        <nav aria-label="Jump to" className="flex flex-wrap gap-2">
          <a href="#websites" className="pill pill-glass">
            Websites <span className="text-muted">{websiteProjects.length}</span>
          </a>
          <a href="#seo" className="pill pill-glass">
            SEO, AEO &amp; GEO <span className="text-muted">{seoProjects.length}</span>
          </a>
        </nav>
      </PageHeader>

      <section id="websites" aria-labelledby="websites-title" className="container-x scroll-mt-24 pb-[clamp(72px,12vh,140px)]">
        <h2 id="websites-title" className="h-section" data-split>
          Websites <em>I built.</em>
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {websiteProjects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} preload={i === 0} size={i === 0 ? "lg" : "md"} className={i === 0 ? "md:col-span-2" : ""} />
          ))}
        </div>
      </section>

      <section id="seo" aria-labelledby="seo-title" className="container-x scroll-mt-24 pb-[clamp(48px,8vh,96px)]">
        <h2 id="seo-title" className="h-section" data-split>
          SEO, AEO <em>&amp; GEO.</em>
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {seoProjects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <CtaBlock />
    </PageTransition>
  );
}
