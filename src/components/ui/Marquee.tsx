/**
 * CSS-only marquee (transform animation, paused on hover, stopped for reduced
 * motion). The second copy is aria-hidden so the list is read once.
 */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10 motion-safe:animate-[marquee_38s_linear_infinite] group-hover:[animation-play-state:paused]"
    >
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
          <span>{item}</span>
          <span aria-hidden="true" className="size-1.5 rounded-full bg-muted" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee group flex overflow-hidden border-y border-line py-5 text-[clamp(20px,2.2vw,32px)] font-semibold tracking-[-0.03em]">
      {row(false)}
      {row(true)}
    </div>
  );
}
