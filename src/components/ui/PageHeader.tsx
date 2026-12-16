import type { CSSProperties } from "react";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/**
 * Inner-page header: eyebrow, one H1 with an optional gradient phrase, and an
 * intro. CSS-only entrance so it paints immediately (LCP friendly).
 */
export function PageHeader({
  label,
  title,
  emphasis,
  intro,
  children,
  compact = false,
}: {
  label: string;
  title: string;
  /** The gradient phrase, appended after the title. */
  emphasis?: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  /** Less top space, for pages with a breadcrumb above the header. */
  compact?: boolean;
}) {
  return (
    <header className={`container-x pb-[clamp(48px,8vh,96px)] ${compact ? "pt-[clamp(24px,5vh,56px)]" : "pt-[calc(var(--nav-h)+clamp(72px,13vh,150px))]"}`}>
      <p className="eyebrow intro-fade" style={d(0.05)}>
        {label}
      </p>
      <h1 className="display mt-6 max-w-[16ch] text-[clamp(46px,8vw,124px)]">
        <span className="intro-line">
          <span style={d(0.1)}>
            {title}
            {emphasis && (
              <>
                {" "}
                <em>{emphasis}</em>
              </>
            )}
          </span>
        </span>
      </h1>
      {intro && (
        <div className="intro-fade mt-8 max-w-[56ch] text-[clamp(17px,1.35vw,20px)] leading-relaxed text-muted" style={d(0.3)}>
          {intro}
        </div>
      )}
      {children && (
        <div className="intro-fade mt-9" style={d(0.4)}>
          {children}
        </div>
      )}
    </header>
  );
}
