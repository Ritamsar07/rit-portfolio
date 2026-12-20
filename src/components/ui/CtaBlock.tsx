import Link from "next/link";
import { site } from "@/content/site";
import { Arrow } from "./Arrow";

export function CtaBlock() {
  return (
    <section className="cta pattern">
      <div className="wrap">
        <p className="eyebrow">Have a project in mind?</p>
        <h2><Link href="/contact">Let’s talk<span>.</span> <Arrow angle={-45}/></Link></h2>
        <a className="under" href={site.contact.whatsappUrl} target="_blank" rel="noopener">Or message me on WhatsApp <Arrow angle={-45} size={18} /></a>
      </div>
    </section>
  );
}
