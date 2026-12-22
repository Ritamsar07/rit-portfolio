import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { breadcrumbs } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { PageTransition } from "@/components/motion/PageTransition";
import { WorkIndex } from "@/components/ui/WorkIndex";
import localFont from "next/font/local";
import { ProjectArtwork } from "./ProjectArtwork";
import { ProjectNotes } from "./ProjectNotes";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { projects } from "@/content/projects";

// Not preloaded: prefetching /work from any page would otherwise pull these
// fonts (about 60 KB) into pages that never use them.
const serif = localFont({
  variable: "--folio-serif",
  preload: false,
  src: [
    { path: "../../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2", style: "normal" },
    { path: "../../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2", style: "italic" },
  ],
});
const condensed = localFont({
  variable: "--folio-condensed",
  preload: false,
  src: "../../../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2",
});

export const metadata: Metadata = pageMeta({
  title: "Work | Websites and SEO, AEO, GEO projects",
  description: "Explore my website builds and search optimisation projects, from a 3D gaming lounge to an online piano shop.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <PageTransition>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }])} />
      <section className={`wrap ${serif.variable} ${condensed.variable}`} aria-label="Portfolio">
        <WorkIndex items={projects.map(({ slug, name, shortName, kind, sector, summary, stack, liveUrl, images }) => ({
          slug, name, shortName, kind, sector, summary, stack, liveUrl, thumbnail: images.desktop,
        }))}>
          {projects.map((project, index) => (
            <ProjectArtwork key={project.slug} project={project} eager={index < 2} />
          ))}
        </WorkIndex>
      </section>
      <ProjectNotes />
      <CtaBlock />
    </PageTransition>
  );
}
