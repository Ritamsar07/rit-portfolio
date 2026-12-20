import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { breadcrumbs, caseStudySchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Laptop, Phone } from "@/components/ui/ProjectCard";
import { Arrow } from "@/components/ui/Arrow";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/motion/PageTransition";
import { MotionCard } from "@/components/motion/MotionCard";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { CountUp } from "@/components/ui/CountUp";
import { getProject, projects } from "@/content/projects";
import { isPlaceholder } from "@/content/types";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = getProject(slug);
  if (!p) return {};
  const what = p.kind === "seo" ? "SEO case study" : p.kind === "concept" ? "concept build" : "website case study";
  // Keep titles within ~60 characters including " | Ritam Sarkar".
  const name = `${p.name}: ${what}`.length > 46 && p.shortName ? p.shortName : p.name;
  const withStack = `${p.summary} Stack: ${p.stack.join(", ")}.`;
  return pageMeta({
    title: `${name}: ${what}`,
    description: withStack.length <= 160 ? withStack : p.summary,
    path: `/work/${p.slug}`,
  });
}

const kindLabel = { build: "Website", seo: "SEO · AEO · GEO", concept: "Concept build" } as const;

export default async function CaseStudy(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const p = getProject(slug);
  if (!p) notFound();

  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(index + 1) % projects.length];
  const confirmedApproach = p.approach.filter((step): step is string => !isPlaceholder(step));
  const confirmedResults = p.results.filter((result): result is { label: string; value: string } => !isPlaceholder(result.value));

  return (
    <PageTransition>
      <JsonLd data={caseStudySchema(p)} />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }, { name: p.name, path: `/work/${p.slug}` }])} />
      <article className="wrap section inner case">
        <header>
          <div className="case-nav mono">
            <Link href="/work" className="under"><Arrow angle={180}/> All projects</Link>
            <span>{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
          </div>
          <h1 className="headline">{p.name}<span>.</span></h1>
          <div className="case-summary">
            <p>{p.summary}</p>
            <a href={p.liveUrl} target="_blank" rel="noopener" className="action mono">Visit live site <Arrow angle={-45} /></a>
          </div>
        </header>
        <MotionCard className="devices pattern">
          <figure>
            <Laptop project={p} preload large />
            <figcaption className="label">Desktop</figcaption>
          </figure>
          <figure>
            <Phone project={p} eager />
            <figcaption className="label">Mobile</figcaption>
          </figure>
        </MotionCard>
        <dl className="details">
          <div><dt className="eyebrow">Sector</dt><dd>{p.sector}</dd></div>
          <div><dt className="eyebrow">My role</dt><dd>{p.kind === "concept" || isPlaceholder(p.role) ? kindLabel[p.kind] : p.role}</dd></div>
          <div><dt className="eyebrow">Tools &amp; technology</dt><dd>{p.stack.join(", ")}</dd></div>
        </dl>

        {!isPlaceholder(p.problem) && <section className="spread ruled">
          <h2 className="eyebrow">The challenge</h2>
          <p>{p.problem}</p>
        </section>}
        {confirmedApproach.length > 0 && <section className="spread ruled">
          <h2 className="eyebrow">What I did</h2>
          <ol>{confirmedApproach.map(step => <li key={step}>{step}</li>)}</ol>
        </section>}
        {confirmedResults.length > 0 && <section className="spread ruled">
          <h2 className="eyebrow">The outcome</h2>
          <dl>
            {confirmedResults.map(result => (
              <div key={result.label}>
                <dt>{result.label}</dt>
                <dd className="lead"><CountUp value={result.value} /></dd>
              </div>
            ))}
          </dl>
        </section>}

        <nav aria-label="Next project" className="ruled">
          <p className="eyebrow">Next project</p>
          <Link href={`/work/${next.slug}`} className="next-link">
            {next.shortName || next.name}<Arrow />
          </Link>
        </nav>
      </article>
      <CtaBlock />
    </PageTransition>
  );
}
