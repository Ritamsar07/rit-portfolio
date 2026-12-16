import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { breadcrumbs, caseStudySchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageHeader } from "@/components/ui/PageHeader";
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
      <nav aria-label="Breadcrumb" className="container-x label pt-[calc(var(--nav-h)+40px)]">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link className="inline-flex min-h-11 items-center hover:text-bone" href="/">Home</Link>
          </li>
          <li aria-hidden="true" className="inline-flex min-h-11 items-center">/</li>
          <li>
            <Link className="inline-flex min-h-11 items-center hover:text-bone" href="/work">Work</Link>
          </li>
          <li aria-hidden="true" className="inline-flex min-h-11 items-center">/</li>
          <li className="inline-flex min-h-11 items-center text-bone" aria-current="page">{p.name}</li>
        </ol>
      </nav>

      <PageHeader compact label={`${kindLabel[p.kind]} · ${p.sector}`} title={p.name} intro={p.summary}>
        <dl className="glass grid gap-6 p-6 sm:grid-cols-3 md:p-8">
          {!isPlaceholder(p.role) && (
            <div>
              <dt className="label">Role</dt>
              <dd className="mt-2">{p.role}</dd>
            </div>
          )}
          <div>
            <dt className="label">Stack</dt>
            <dd className="mt-2">{p.stack.join(", ")}</dd>
          </div>
          <div>
            <dt className="label">Live site</dt>
            <dd className="mt-2">
              <a href={p.liveUrl} target="_blank" rel="noopener" className="link-draw inline-flex min-h-11 items-center gap-2 text-bone">
                {new URL(p.liveUrl).hostname.replace(/^www\./, "")} <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </dd>
          </div>
        </dl>
      </PageHeader>

      {/* Real screenshots of the live site */}
      <section aria-label="Screenshots" className="container-x grid grid-cols-4 gap-5 md:grid-cols-12">
        <figure className="col-span-4 md:col-span-9" data-anim="clip">
          <Image
            src={p.images.desktop}
            alt={p.images.alt}
            width={1440}
            height={900}
            preload
            sizes="(min-width: 768px) 75vw, 100vw"
            className="w-full rounded-[18px] border border-line"
          />
          <figcaption className="label mt-3">Desktop, 1440 px</figcaption>
        </figure>
        <figure className="col-span-2 md:col-span-3" data-anim="clip">
          <Image
            src={p.images.mobile}
            alt={`${p.name} on a phone, 390 px wide`}
            width={780}
            height={1688}
            sizes="(min-width: 768px) 25vw, 50vw"
            className="w-full rounded-[18px] border border-line"
          />
          <figcaption className="label mt-3">Mobile, 390 px</figcaption>
        </figure>
      </section>

      {!isPlaceholder(p.problem) && <section aria-labelledby="problem-title" className="container-x grid gap-6 py-[clamp(56px,10vh,120px)] md:grid-cols-12">
        <h2 id="problem-title" className="eyebrow md:col-span-3 md:self-start">The challenge</h2>
        <div className="text-[clamp(20px,1.8vw,26px)] leading-[1.45] md:col-span-8 md:col-start-5">
          {p.problem}
        </div>
      </section>}

      {confirmedApproach.length > 0 && <section aria-labelledby="approach-title" className="container-x grid gap-6 py-[clamp(56px,10vh,120px)] md:grid-cols-12">
        <h2 id="approach-title" className="eyebrow md:col-span-3 md:self-start">What I did</h2>
        <ol className="space-y-4 md:col-span-8 md:col-start-5">
          {confirmedApproach.map((step, i) => (
            <li key={i} className="flex gap-4">
              <span className="label pt-1.5 text-signal">{String(i + 1).padStart(2, "0")}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>}

      <section aria-labelledby="stack-title" className="container-x grid gap-6 py-[clamp(56px,10vh,120px)] md:grid-cols-12">
        <h2 id="stack-title" className="eyebrow md:col-span-3 md:self-start">Stack</h2>
        <ul className="flex flex-wrap gap-3 md:col-span-8 md:col-start-5" data-anim="chips">
          {p.stack.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="result-title" className="container-x grid gap-6 py-[clamp(56px,10vh,120px)] md:grid-cols-12">
        <h2 id="result-title" className="eyebrow md:col-span-3 md:self-start">The outcome</h2>
        <div className="md:col-span-8 md:col-start-5">
          {confirmedResults.length ? (
            <dl className="grid gap-8 sm:grid-cols-2">
              {confirmedResults.map((r) => (
                <div key={r.label} className="flex flex-col-reverse">
                  <dt className="label mt-3">{r.label}</dt>
                  <dd className="grad-text text-[clamp(40px,5vw,72px)] font-semibold leading-none tracking-tighter">
                    <CountUp value={r.value} />
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <div className="flex flex-wrap items-center gap-4">
              <p className="text-muted">The site is live. See it for yourself:</p>
              <a className="pill pill-glass" href={p.liveUrl} target="_blank" rel="noopener">
                Visit {new URL(p.liveUrl).hostname.replace(/^www\./, "")} <span aria-hidden="true" className="pill-arrow">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          )}
        </div>
      </section>


      <nav aria-label="Next project" className="container-x flex flex-col items-start py-[clamp(40px,8vh,90px)]">
        <p className="eyebrow mb-5">Next project</p>
        <Link
          href={`/work/${next.slug}`}
          transitionTypes={["nav-forward"]}
          className="group inline-flex items-baseline gap-4 text-[clamp(40px,7vw,112px)] font-semibold leading-[0.95] tracking-[-0.045em] transition-colors hover:text-signal"
        >
          {next.name}
          <span aria-hidden="true" className="transition-transform duration-500 ease-expo-out group-hover:translate-x-3">→</span>
        </Link>
      </nav>

      <CtaBlock />
    </PageTransition>
  );
}
