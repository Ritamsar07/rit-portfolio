import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageTransition } from "@/components/motion/PageTransition";
import { SilkHero } from "@/components/three/SilkHero";
import { site } from "@/content/site";
import { seoProjects, websiteProjects } from "@/content/projects";
import { about, stack } from "@/content/home";

/** Plain description of how Ritam works (no claims or numbers). */
const statement =
  "Every site I build is made to be found: fast on phones, clear to read, and structured so Google and AI assistants understand it.";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** Website grid spans: a large first card, then a row of four-wide cards. */
const siteSpans = ["md:col-span-2 lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];

export default function Home() {
  const [firstSite, ...otherSites] = websiteProjects;
  return (
    <PageTransition>
      {/* ---------------- Hero: full-bleed silk light ---------------- */}
      <section id="hero" aria-labelledby="hero-title" className="relative isolate min-h-[100svh] overflow-clip">
        <SilkHero />
        <div aria-hidden="true" className="silk-veil" />
        <div className="container-x relative flex min-h-[100svh] flex-col justify-center pb-24 pt-[calc(var(--nav-h)+56px)]">
          <div data-hero-copy className="max-w-[1100px]">
            <p className="chip intro-fade gap-2 !bg-[rgba(10,14,25,0.45)] !text-[13px] text-muted backdrop-blur-md" style={d(0)}>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-teal" />
              Web design · Development · SEO · AEO · GEO
            </p>
            <h1 id="hero-title" className="display mt-7 text-[clamp(48px,10vw,172px)]">
              {site.hero.lines.map((line, i) => (
                <span key={line} className="intro-line">
                  <span style={d(0.08 + i * 0.08)}>{line}</span>
                </span>
              ))}
              <span className="intro-line">
                <span style={d(0.2)}>
                  <em>{site.hero.emphasis}</em>
                </span>
              </span>
            </h1>
            <p className="intro-fade mt-7 max-w-[46ch] text-[clamp(17px,1.35vw,20px)] leading-relaxed text-[#c9cdd8]" style={d(0.35)}>
              {site.hero.sub}
            </p>
            <div className="intro-fade mt-9 flex flex-wrap gap-3" style={d(0.45)}>
              <Button href="#websites">See the work</Button>
              <Button href="/contact" variant="ghost">
                Start a project
              </Button>
            </div>
          </div>
        </div>
        <div className="container-x label absolute inset-x-0 bottom-6 flex items-center justify-between">
          <span className="hidden sm:inline">{site.availability.open ? site.availability.label : ""}</span>
          <a href="#websites" className="inline-flex min-h-11 items-center gap-2">
            Scroll <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <Marquee items={[...stack.build.slice(0, 8), ...stack.search.slice(0, 5)]} />

      {/* ---------------- Websites ---------------- */}
      <section id="websites" aria-labelledby="websites-title" className="scroll-mt-24 py-[clamp(80px,13vh,160px)]">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow">01 · Websites</p>
              <h2 id="websites-title" className="h-section mt-5" data-split>
                Websites I&rsquo;ve <em>designed and built.</em>
              </h2>
            </div>
            <p className="max-w-[44ch] text-muted md:col-span-4 md:col-start-9">
              Online stores, booking sites and business sites. Hand-coded or built on WordPress, fast on phones, set up for search from day one.
            </p>
          </div>
          <div className="mt-[clamp(40px,6vh,72px)] grid gap-5 md:grid-cols-2 lg:grid-cols-12">
            <ProjectCard project={firstSite} size="lg" className={siteSpans[0]} />
            {otherSites.map((p, i) => (
              <ProjectCard key={p.slug} project={p} className={siteSpans[i + 1]} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Chapter statement (words light up on scroll) ---------------- */}
      <section aria-label="How I work" className="statement" data-statement>
        <div className="statement-inner container-x">
          <p className="statement-text">
            {statement.split(" ").map((w, i) => (
              <span key={i} className="w">
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ---------------- SEO, AEO & GEO ---------------- */}
      <section id="seo" aria-labelledby="seo-title" className="scroll-mt-24 pb-[clamp(80px,13vh,160px)]">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow">02 · SEO, AEO &amp; GEO</p>
              <h2 id="seo-title" className="h-section mt-5" data-split>
                Search work, for Google <em>and AI answers.</em>
              </h2>
            </div>
            <p className="max-w-[44ch] text-muted md:col-span-4 md:col-start-9">
              Technical, on-page and local SEO, plus content and structured data that answer engines and AI tools can read and quote.
            </p>
          </div>
          <div className="mt-[clamp(40px,6vh,72px)] grid gap-5 md:grid-cols-2">
            {seoProjects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button href="/work" variant="ghost">
              All work
            </Button>
          </div>
        </div>
      </section>

      {/* ---------------- About teaser ---------------- */}
      <section id="about" aria-labelledby="about-title" className="pb-[clamp(80px,13vh,160px)]">
        <div className="container-x">
          <GlassCard as="div" max={3} className="grid gap-10 p-[clamp(24px,4vw,64px)] md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="eyebrow">03 · About</p>
              <h2 id="about-title" className="h-section mt-5" data-split>
                Hi, I&rsquo;m <em>Ritam.</em>
              </h2>
            </div>
            <div className="md:col-span-7">
              <p className="text-[clamp(18px,1.5vw,22px)] leading-relaxed">{about.intro}</p>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tools I use" data-anim="chips">
                {[...stack.build.slice(0, 6), ...stack.search.slice(0, 3)].map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <Button href="/about" variant="ghost">
                  More about me
                </Button>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* ---------------- Contact ---------------- */}
      <section id="contact" aria-labelledby="contact-title" className="pb-[clamp(40px,8vh,80px)]">
        <div className="container-x">
          <div className="glass relative overflow-hidden px-[clamp(24px,5vw,80px)] py-[clamp(56px,10vh,120px)] text-center">
            <div aria-hidden="true" className="cta-glow" />
            <p className="eyebrow relative justify-center">04 · Contact</p>
            <h2 id="contact-title" className="display relative mx-auto mt-6 max-w-[14ch] text-[clamp(44px,7vw,108px)]" data-split>
              Have a project? <em>Let&rsquo;s talk.</em>
            </h2>
            <p className="relative mx-auto mt-6 max-w-[48ch] text-muted">
              Tell me about your business and what you need: a new website, better rankings, or both. I&rsquo;ll reply with a clear next step.
            </p>
            <div className="relative mt-9 flex flex-wrap justify-center gap-3">
              <Button href="/contact">Start a project</Button>
              <Button href={site.contact.whatsappUrl} variant="ghost" external>
                WhatsApp
              </Button>
            </div>
            <p className="relative mt-8 text-[15px] text-muted">
              or email{" "}
              <a href={`mailto:${site.contact.email as string}`} className="link-draw inline-flex min-h-11 items-center text-bone">
                {site.contact.email as string}
              </a>
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
