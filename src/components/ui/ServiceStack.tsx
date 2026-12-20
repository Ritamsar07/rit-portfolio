import type { CSSProperties } from "react";
import Link from "next/link";
import { Arrow } from "./Arrow";
import styles from "./ServiceStack.module.css";

const services = [
  {
    title: "Web development",
    copy: "I design and build responsive websites around the next step a visitor wants to take. At Sam Studio, that means going from comparing treatments to booking an appointment.",
    slug: "sam-studio",
    example: "Sam Studio",
  },
  {
    title: "Local search",
    copy: "I help search engines understand what a business offers and where it operates. For a Melbourne taxi service, I added structured data for the business and its booking FAQs.",
    slug: "nw-melbourne-taxi",
    example: "NW Melbourne Taxi",
  },
  {
    title: "AI search",
    copy: "I turn customer questions into clear answers that people can read and AI tools can interpret. For Evermore Ridge, I paired wedding FAQs with structured venue information.",
    slug: "evermore-ridge",
    example: "Evermore Ridge",
  },
];

function LineStudy({ index }: { index: number }) {
  return (
    <svg className={styles.study} viewBox="-110 -110 220 220" fill="none" stroke="currentColor" strokeWidth="1.15" aria-hidden="true">
      {index === 0 && Array.from({ length: 23 }, (_, i) => (
        <rect key={i} x="-77" y="-77" width="154" height="154" rx="9"
          transform={`rotate(${i * 5}) scale(${1 - i * .036})`} />
      ))}
      {index === 1 && (
        <g transform="rotate(-28)">
          <circle r="96" />
          {Array.from({ length: 13 }, (_, i) => <ellipse key={i} rx={5 + 7 * i} ry="96" />)}
          {Array.from({ length: 15 }, (_, i) => (
            <ellipse key={i} cy={(i - 7) * 12} rx={Math.sqrt(96 ** 2 - ((i - 7) * 12) ** 2)} ry={6} />
          ))}
        </g>
      )}
      {index === 2 && Array.from({ length: 36 }, (_, i) => (
        <ellipse key={i} cx="62" rx="42" ry="26" transform={`rotate(${i * 10}) rotate(32 62 0)`} />
      ))}
    </svg>
  );
}

export function ServiceStack() {
  return (
    <section aria-labelledby="services-title" className={`wrap section ${styles.services}`}>
      <div className={styles.intro}>
        <h2 id="services-title" className="headline">What I do<span>.</span></h2>
        <p>I build new sites and help existing ones reach people through search.</p>
        <Link href="/contact" className="under mono">Discuss a project <Arrow angle={-45} /></Link>
      </div>
      <ol className={styles.stack}>
        {services.map(({ title, copy, slug, example }, index) => (
          <li key={slug} style={{ "--i": index, "--left": services.length - index - 1 } as CSSProperties}>
            <Link href={`/work/${slug}`} className={styles.card}>
              <h3><span className="mono">0{index + 1}</span>{title}</h3>
              <div className={styles.body}>
                <LineStudy index={index} />
                <div>
                  <p>{copy}</p>
                  <span className="mono">{example} <Arrow angle={-45} /></span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
