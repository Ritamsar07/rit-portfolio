import Image from "next/image";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { breadcrumbs } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PageTransition } from "@/components/motion/PageTransition";
import { MotionCard } from "@/components/motion/MotionCard";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { about, stack } from "@/content/home";

export const metadata: Metadata = pageMeta({
  title: "About Ritam Sarkar",
  description:
    "Ritam Sarkar is a web developer and search engine optimiser from India working across SEO, AEO and GEO, and a B.Tech student in AI & Machine Learning.",
  path: "/about",
});

const services = [
  {
    title: "Web design & development",
    body: "I design the layout, build the pages and test them on phones and desktops. For a hair studio that meant making treatments easy to compare and appointments easy to book.",
    tools: stack.build,
  },
  {
    title: "Search optimisation",
    body: "I check how search engines crawl a site, fix technical issues and make local services easier to find. I also run Google Ads campaigns and track what happens after the click.",
    tools: stack.search,
  },
  {
    title: "AEO & GEO",
    body: "I turn customer questions into clear answers and add structured data to pages. That gives search engines and AI assistants more context about a business, its services and its location.",
    tools: ["FAQPage", "LocalBusiness", "EventVenue", ...stack.ai],
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <div className="wrap section inner">
        <section className="about-intro">
          <div>
            <p className="eyebrow">About me</p>
            <h1 className="headline">Hi, I’m Ritam<span>.</span></h1>
            <p className="intro-copy">I’m a web developer and search specialist based in {about.location}. I work on both sides of a visit, from the search that brings someone to a website to the booking or purchase they make there.</p>
          </div>
          <MotionCard className="print-stack">
            <figure className="profile pattern">
              <Image src="/ritam.webp" alt="Ritam Sarkar" width={1088} height={1445} sizes="(min-width: 741px) 33vw, 90vw" preload />
            </figure>
          </MotionCard>
        </section>
        <section className="spread ruled">
          <h2 className="eyebrow">What I do</h2>
          <div className="services">
            {services.map(({ title,body,tools }, index) => (
              <details key={title} open={index === 0}>
                <summary>{title}</summary>
                <p>{body}</p>
                <ul>{tools.map(tool => <li className="mono" key={tool}>{tool}</li>)}</ul>
              </details>
            ))}
          </div>
        </section>
        <section className="spread ruled">
          <h2 className="eyebrow">Education</h2>
          <div>
            <p className="subhead">{about.education.school}</p>
            <p className="intro-copy">{about.education.degree}</p>
            <p className="mono mt-5">{about.education.period}</p>
          </div>
        </section>
      </div>
      <CtaBlock />
    </PageTransition>
  );
}
