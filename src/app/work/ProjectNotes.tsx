"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { Arrow } from "@/components/ui/Arrow";
import styles from "./notes.module.css";

const notes = [
  {
    slug: "sam-studio",
    project: "Sam Studio",
    title: "A shorter path to booking",
    text: "Some visitors know which treatment they want. Others need to compare options first. I put booking on the first screen and gave the second group a treatment explorer. On mobile, call and WhatsApp shortcuts stay within reach.",
  },
  {
    slug: "gaming-lounge",
    project: "Gaming Lounge",
    title: "A tour you can scroll through",
    text: "For this concept, I built the lounge in Three.js so visitors could see the layout before choosing a slot. The tour follows the scroll, with separate controls for exploring games and booking a session.",
  },
  {
    slug: "evermore-ridge",
    project: "Evermore Ridge",
    title: "Making a venue easier to find",
    text: "A couple planning a wedding and a search engine need different ways to read the same information. I wrote direct FAQ answers for couples and used LocalBusiness and EventVenue markup to describe the venue to search engines.",
  },
];

export function ProjectNotes() {
  const [current, setCurrent] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const active = expanded ? current : null;

  function toggleNote(index: number) {
    setCurrent(index);
    setExpanded(active !== index);
  }

  return (
    <section className={styles.notes} aria-labelledby="notes-title">
      <div className={`wrap section ${styles.layout}`}>
        <h2 id="notes-title" className="headline">Project notes<span>.</span></h2>
        <div className={styles.photos} aria-label="Choose a project note" role="group">
          {notes.map(({ slug, project }, index) => {
            const side = (index - current + notes.length + 1) % notes.length - 1;
            return (
              <button key={slug} className={styles.print} style={{ "--side": side } as CSSProperties}
                data-front={side === 0} onClick={() => toggleNote(index)}
                aria-pressed={active === index} aria-label={`Read the note on ${project}`}>
                <span className={styles.paper}>
                  <Image src={`/film/${slug}.webp`} alt="" width={800} height={800} sizes="(max-width: 800px) 54vw, 28vw" />
                  <span className="mono">0{index + 1} / {project}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div className={styles.entries}>
          {notes.map(({ slug, title, project, text }, index) => (
            <div key={slug} className={styles.entry}>
              <h3>
                <button aria-expanded={active === index} aria-controls={`note-${slug}`}
                  onClick={() => toggleNote(index)}>
                  <span className="mono">0{index + 1}</span>{title}
                  <i aria-hidden="true" />
                </button>
              </h3>
              <div id={`note-${slug}`} className={styles.content} aria-hidden={active !== index} inert={active !== index}>
                <div>
                  <p>{text}</p>
                  <Link href={`/work/${slug}`} className="mono under">{project} <Arrow angle={-45} /></Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
