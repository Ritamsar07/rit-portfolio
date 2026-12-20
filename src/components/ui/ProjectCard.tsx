import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";
import { MotionCard } from "@/components/motion/MotionCard";
import { Arrow } from "./Arrow";

const roles = { build: "Design & development", seo: "SEO, AEO & GEO", concept: "Concept build" };

export function Laptop({ project, preload = false, large = false }: {
  project: Project; preload?: boolean; large?: boolean;
}) {
  return (
    <div className="laptop">
      <div className="screen">
        <Image src={project.images.desktop} alt={project.images.alt} width={1440} height={900}
          preload={preload} sizes={large ? "(min-width: 760px) 65vw, 88vw" : "(min-width: 1060px) 27vw, (min-width: 660px) 42vw, 88vw"} />
      </div>
      <div className="keyboard" />
    </div>
  );
}

export function Phone({ project, eager }: { project: Project; eager?: boolean }) {
  return (
    <div className="phone">
      <Image src={project.images.mobile} alt={project.images.mobileAlt} width={780} height={1688}
        loading={eager ? "eager" : "lazy"} sizes={eager ? "(min-width: 760px) 20vw, 60vw" : "(min-width: 760px) 11vw, 22vw"} />
    </div>
  );
}

export function ProjectCard({ project, preload }: { project: Project; preload?: boolean }) {
  return (
    <article className="project">
      <Link href={`/work/${project.slug}`} aria-label={`View ${project.name}`}>
        <MotionCard className="preview">
          <div className="device-pair">
            <Laptop project={project} preload={preload} />
            <Phone project={project} />
          </div>
        </MotionCard>
        <div className="project-info">
          <div>
            <h3>{project.shortName || project.name}</h3>
            <p>{roles[project.kind]}</p>
          </div>
          <Arrow angle={-45} size={27} />
        </div>
      </Link>
    </article>
  );
}
