/**
 * Content model.
 *
 * Rule: nothing is invented. Any value Ritam has not supplied is created with
 * `TODO("what is needed")`. Public pages omit missing claims, while
 * `pnpm placeholders` lists every item still needed.
 */

export type Placeholder = {
  readonly __placeholder: true;
  /** What Ritam needs to supply. */
  readonly need: string;
};

export function TODO(need: string): Placeholder {
  return { __placeholder: true, need };
}

/** A value that is either real or a marked placeholder. */
export type Maybe<T> = T | Placeholder;

export function isPlaceholder(value: unknown): value is Placeholder {
  return (
    typeof value === "object" &&
    value !== null &&
    (value as Placeholder).__placeholder === true
  );
}

export type ProjectKind = "build" | "seo" | "concept";

export type Project = {
  slug: string;
  name: string;
  /** Shorter name for page titles when the full name is long. */
  shortName?: string;
  kind: ProjectKind;
  /** Industry only. Never a location. */
  sector: string;
  /** One-line description of the site. */
  summary: string;
  /** Verified from the live site (see docs/research/AUDIT.md). */
  stack: string[];
  /** Ritam's role. Placeholder where unconfirmed. */
  role: Maybe<string>;
  liveUrl: string;
  featured: boolean;
  /** Real screenshots captured from the live site. */
  images: { desktop: string; mobile: string; alt: string; mobileAlt: string };
  /** Case-study body. Placeholders until Ritam supplies details. */
  problem: Maybe<string>;
  approach: Maybe<string>[];
  /** Only numbers Ritam supplies. Empty means "no numbers yet". */
  results: { label: string; value: Maybe<string> }[];
  /** Client permission to feature the site and any analytics screenshots. */
  permission: Maybe<"granted">;
  /** Notes Ritam must act on before launch (from the audit). */
  launchNotes?: string[];
};
