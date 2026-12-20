import Link from "next/link";
import Image from "next/image";
import { PageTransition } from "@/components/motion/PageTransition";
import { MotionCard } from "@/components/motion/MotionCard";
import { Monogram } from "@/components/layout/Nav";
import { PortraitHero } from "@/components/ui/PortraitHero";
import { Arrow } from "@/components/ui/Arrow";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ServiceStack } from "@/components/ui/ServiceStack";
import { CtaBlock } from "@/components/ui/CtaBlock";
import { projects } from "@/content/projects";

const selection = ["sam-studio", "gaming-lounge", "evermore-ridge", "pcnc", "hamilton-piano", "dragon-king-shotokan"];

export default function Home() {
  return (
    <PageTransition>
      <PortraitHero />
      <section id="work" aria-labelledby="work-title" className="wrap section">
        <div className="section-head">
          <h2 id="work-title" className="headline">Selected work<span>.</span></h2>
          <Link href="/work" className="under mono">All projects ({projects.length}) <Arrow angle={-45}/></Link>
        </div>
        <div className="projects">
          {selection.map(slug => {
            const project = projects.find(item => item.slug === slug);
            return project && <ProjectCard project={project} key={slug} />;
          })}
        </div>
      </section>
      <ServiceStack />
      <section className="bio">
        <div className="wrap spread section">
          <div className="bio-intro">
            <h2 className="eyebrow">About me</h2>
            <Link href="/about" className="bio-print" aria-label="About Ritam Sarkar">
              <MotionCard className="print-stack identity">
                <div className="identity-face" aria-hidden="true">
                  <Monogram />
                  <span>Ritam Sarkar</span>
                  <Image src="/ritam-studio.webp" width={1254} height={1254} sizes="(max-width: 740px) 120px, 15vw" alt="" />
                </div>
              </MotionCard>
            </Link>
          </div>
          <div>
            <p>I’m Ritam, a web developer in West Bengal, India. I build websites and help people find them through Google, local search and AI answers.</p>
            <Link href="/about" className="under mono">More about me <Arrow angle={-45} /></Link>
          </div>
        </div>
      </section>
      <CtaBlock />
    </PageTransition>
  );
}
