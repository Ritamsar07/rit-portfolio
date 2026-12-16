import { site } from "@/content/site";
import { isPlaceholder } from "@/content/types";

/** Email, WhatsApp and phone as real links (44px targets). */
export function ContactLinks({ className = "" }: { className?: string }) {
  const { email, whatsapp, whatsappUrl, phoneDisplay, phoneE164 } = site.contact;
  const row = "flex min-w-0 flex-wrap items-center gap-x-4";
  const link =
    "inline-flex min-h-11 items-center gap-2 break-all text-bone underline decoration-white/20 underline-offset-4 transition-colors hover:text-signal hover:decoration-signal";
  return (
    <dl className={`grid gap-1 ${className}`}>
      {!isPlaceholder(email) && <div className={row}>
        <dt className="label w-24 shrink-0">Email</dt>
        <dd>
          <a className={link} href={`mailto:${email}`}>
            {email}
          </a>
        </dd>
      </div>}
      {!isPlaceholder(whatsapp) && <div className={row}>
        <dt className="label w-24 shrink-0">WhatsApp</dt>
        <dd>
          <a className={link} href={whatsappUrl} target="_blank" rel="noopener">
            {whatsapp}
            <span className="sr-only">(opens WhatsApp)</span>
          </a>
        </dd>
      </div>}
      <div className={row}>
        <dt className="label w-24 shrink-0">Phone</dt>
        <dd>
          <a className={link} href={`tel:${phoneE164}`}>
            {phoneDisplay}
          </a>
        </dd>
      </div>
    </dl>
  );
}
