import { site } from "@/content/site";
import { Button } from "./Button";

/** Closing call to action used at the end of inner pages. */
export function CtaBlock({ title = "Have a project?", emphasis = "Let's talk." }: { title?: string; emphasis?: string }) {
  return (
    <section aria-labelledby="cta-title" className="container-x pb-[clamp(24px,6vh,64px)] pt-[clamp(40px,8vh,96px)]">
      <div className="glass relative overflow-hidden px-[clamp(24px,5vw,80px)] py-[clamp(48px,9vh,104px)] text-center">
        <div aria-hidden="true" className="cta-glow" />
        <h2 id="cta-title" className="display relative mx-auto max-w-[14ch] text-[clamp(40px,6vw,88px)]" data-split>
          {title} <em>{emphasis}</em>
        </h2>
        <p className="relative mx-auto mt-6 max-w-[46ch] text-muted">
          Tell me about your business and what you need. I&rsquo;ll reply with a clear next step.
        </p>
        <div className="relative mt-9 flex flex-wrap justify-center gap-3">
          <Button href="/contact">Start a project</Button>
          <Button href={site.contact.whatsappUrl} variant="ghost" external>
            WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
