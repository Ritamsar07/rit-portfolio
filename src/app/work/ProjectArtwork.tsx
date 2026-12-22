import Image from "next/image";
import type { Project } from "@/content/types";
import { MotionCard } from "@/components/motion/MotionCard";
import styles from "./art.module.css";

type ArtworkProps = { project: Project; eager?: boolean };

function Mobile({ project, eager }: ArtworkProps) {
  return (
    <div className={styles.handset}>
      <Image src={project.images.mobile} alt="" width={780} height={1688}
        sizes="(max-width: 720px) 29vw, 17vw" loading={eager ? "eager" : "lazy"} />
    </div>
  );
}

function Desktop({ project, eager }: ArtworkProps) {
  return (
    <Image src={project.images.desktop} alt="" width={1440} height={900}
      sizes="(max-width: 920px) 84vw, 45vw" loading={eager ? "eager" : "lazy"} />
  );
}

function Photograph({ project, eager }: ArtworkProps) {
  const studio = project.slug === "sam-studio";
  return (
    <>
      <Image className={styles.photo} src={`/film/${project.slug}.webp`} alt="" fill
        sizes="(max-width: 920px) 97vw, 54vw" loading={eager ? "eager" : "lazy"} />
      <div className={styles.wordmark}>
        <svg viewBox="0 0 50 34" fill="currentColor" aria-hidden="true">
          <path d="M25 0Q26 16 38 17Q26 18 25 34Q24 18 12 17Q24 16 25 0M7 10Q8 16 13 17Q8 18 7 24Q6 18 1 17Q6 16 7 10M43 10Q44 16 49 17Q44 18 43 24Q42 18 37 17Q42 16 43 10" />
        </svg>
        {studio ? <>Sam <i>Studio</i></> : <>Evermore <i>Ridge</i></>}
        <small>{studio ? "Hair & aesthetics" : "Weddings & events"}</small>
      </div>
      <Mobile project={project} eager={eager} />
    </>
  );
}

function Pass({ project, eager }: ArtworkProps) {
  const gaming = project.slug === "gaming-lounge";
  return (
    <div className={styles.pass}>
      <div className={styles.front}>
        {gaming ? (
          <>
            <div className={styles.gameTitle}>Game hard.<br />Sip <i>slow.</i></div>
            <span className={styles.passMeta}>Gaming Lounge</span>
            <svg className={styles.emblem} viewBox="0 0 54 36" fill="currentColor" aria-hidden="true">
              <path d="M0 35 15 1h10L10 35zm15 0L30 1h10L25 35zm15 0L45 1h9L40 35z" />
            </svg>
          </>
        ) : (
          <>
            <div className={styles.crest}>
              <Image src={project.images.mobile} alt="" width={780} height={1688} sizes="(max-width: 720px) 28vw, 15vw" />
            </div>
            <div className={styles.dojo}>Dragon King<br />Shotokan</div>
            <span className={styles.passMeta}>Karate · India</span>
          </>
        )}
        <div className={styles.barcode} />
      </div>
      <div className={styles.reverse}><Desktop project={project} eager={eager} /></div>
    </div>
  );
}

function Transfer({ project }: ArtworkProps) {
  const north = project.slug === "nw-melbourne-taxi";
  return (
    <>
      <div className={styles.ticket}>
        <span>Melbourne</span>
        <strong>{north ? "North West" : "13 Taxi"}</strong>
        <div className={styles.route}>
          <span>City</span><i />
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M2 13v-2l2-1-2-5h2l4 5h4L8 1h3l6 9h3q5 2 0 4h-3l-6 9H8l4-9H8l-4 5H2l2-5z" />
          </svg>
          <i /><span>Airport</span>
        </div>
        <div className={styles.stub}><div className={styles.barcode} /></div>
      </div>
      <Mobile project={project} />
    </>
  );
}

function composition(props: ArtworkProps) {
  switch (props.project.slug) {
    case "sam-studio":
    case "evermore-ridge":
      return <Photograph {...props} />;
    case "gaming-lounge":
    case "dragon-king-shotokan":
      return <Pass {...props} />;
    case "melbourne-13-taxi":
    case "nw-melbourne-taxi":
      return <Transfer {...props} />;
    default:
      return (
        <>
          <div className={styles.browser}><Desktop {...props} /></div>
          <Mobile {...props} />
        </>
      );
  }
}

export function ProjectArtwork(props: ArtworkProps) {
  return (
    <MotionCard className={`${styles.stage} ${styles[props.project.slug] ?? ""}`}>
      <div className={styles.scene} aria-hidden="true">
        {composition(props)}
      </div>
    </MotionCard>
  );
}
