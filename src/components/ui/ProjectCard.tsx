import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";
import { GlassCard } from "./GlassCard";

const kindLabel = { build: "Website", seo: "SEO · AEO · GEO", concept: "Concept build" } as const;

/** Project card: real screenshot(s), verified scope. No invented results. */
export function ProjectCard({
  project,
  size = "md",
  preload = false,
  className = "",
}: {
  project: Project;
  size?: "md" | "lg";
  /** Set on the first, above-the-fold card (it can be the page's LCP image). */
  preload?: boolean;
  className?: string;
}) {
  const isSite = project.kind !== "seo";
  const host = project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div data-anim="card" className={className}>
    <GlassCard className="group flex h-full flex-col p-2.5 md:p-3" aria-labelledby={`card-${project.slug}`} data-cursor="view">
      <div className="relative overflow-hidden rounded-[16px] border border-line bg-ink-2">
        {/* browser bar */}
        <div aria-hidden="true" className="flex h-8 items-center gap-1.5 border-b border-line px-3">
          <i className="size-2 rounded-full bg-white/15" />
          <i className="size-2 rounded-full bg-white/15" />
          <i className="size-2 rounded-full bg-white/15" />
          <span className="ml-3 truncate font-mono text-[11px] text-muted">{host}</span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden">
          <div data-parallax className="absolute inset-x-0 -inset-y-[7%]">
          <Image
            src={project.images.desktop}
            alt={project.images.alt}
            width={1440}
            height={900}
            preload={preload}
            sizes={size === "lg" ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 42vw, 100vw"}
            className="shot size-full object-cover object-top"
          />
          </div>
        </div>
        {isSite && (
          <div
            aria-hidden="true"
            className="phone absolute bottom-3 right-3 hidden w-[17%] min-w-[74px] overflow-hidden rounded-[14px] border border-white/20 bg-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] sm:block"
          >
            <Image
              src={project.images.mobile}
              alt=""
              width={390}
              height={844}
              sizes="(min-width: 768px) 9vw, 20vw"
              className="aspect-[390/700] w-full object-cover object-top"
            />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-5 md:px-3">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p className="label !text-signal">{kindLabel[project.kind]}</p>
          <p className="label">{project.sector}</p>
        </div>
        <h3
          id={`card-${project.slug}`}
          className={`mt-3 font-semibold tracking-[-0.035em] ${size === "lg" ? "text-[clamp(26px,2.8vw,40px)] leading-[1.02]" : "text-[clamp(22px,2vw,28px)] leading-[1.08]"}`}
        >
          {/* The whole card is clickable via this stretched link. */}
          <Link
            href={`/work/${project.slug}`}
            className="after:absolute after:inset-0 after:z-[1] after:rounded-[inherit] after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-signal"
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 max-w-[52ch] text-[15.5px] leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
            {project.stack.slice(0, 3).map((t) => (
              <li key={t} className="chip !min-h-7 !px-3 !text-[12.5px] text-muted">
                {t}
              </li>
            ))}
          </ul>
          <span aria-hidden="true" className="pill-arrow text-[14px] text-bone">
            Case study →
          </span>
        </div>
      </div>
    </GlassCard>
    </div>
  );
}
