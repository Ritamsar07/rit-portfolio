import type { Metadata } from "next";
import Link from "next/link";
import { RequestedPath } from "@/components/RequestedPath";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const results = [
  { href: "/", title: "Ritam Sarkar: websites that get found", path: "", text: "Web design, development, SEO, AEO and GEO, so businesses get found on Google and in AI answers." },
  { href: "/work", title: "Selected work", path: "work", text: "Websites designed and built, plus SEO, AEO and GEO projects." },
  { href: "/about", title: "About Ritam Sarkar", path: "about", text: "Web developer and search engine optimiser from India." },
  { href: "/contact", title: "Start a project", path: "contact", text: "Send a message, email or WhatsApp." },
];

// Deterministic scatter of "noise" dots (no randomness at render time).
const dots = Array.from({ length: 90 }, (_, i) => {
  const x = (i * 73.13) % 100;
  const y = (i * 41.77 + (i % 7) * 9) % 100;
  const s = 2 + (i % 3);
  return { x, y, s, o: 0.15 + ((i * 17) % 40) / 100 };
});

export default function NotFound() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {dots.map((d, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-signal motion-safe:animate-[fade-up_1.2s_var(--ease-expo-out)_both]"
            style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s, opacity: d.o, animationDelay: `${(i % 12) * 40}ms` }}
          />
        ))}
      </div>

      <section className="container-x relative grid min-h-svh content-center gap-y-10 pb-20 pt-[calc(var(--nav-h)+64px)]">
        <p className="eyebrow">
          404 · No results for <RequestedPath />
        </p>
        <h1 className="display max-w-[14ch] text-[clamp(52px,10vw,168px)]">
          This page didn&apos;t <em>rank.</em>
        </h1>
        <p className="max-w-[52ch] text-muted md:col-span-6">
          Not on Google, not in ChatGPT, not anywhere. The link may be old or mistyped. These pages, on the other hand,
          rank just fine:
        </p>

        <div className="glass max-w-[760px] p-6 md:p-9">
          <p className="label mb-6">About 4 results (0.00 seconds)</p>
          <ol className="space-y-7">
            {results.map((r, i) => (
              <li key={r.href}>
                <p className="label mb-1 normal-case tracking-normal">
                  ritamsarkar <span aria-hidden="true">›</span> {r.path || "home"}
                </p>
                <Link
                  href={r.href}
                  className={`inline-flex min-h-11 items-center text-[clamp(22px,2.2vw,30px)] font-semibold tracking-[-0.03em] underline-offset-4 hover:underline ${i === 0 ? "text-signal" : "text-bone"}`}
                >
                  {r.title}
                </Link>
                <p className="max-w-[60ch] text-muted">{r.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
