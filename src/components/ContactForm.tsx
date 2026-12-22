"use client";

import { useEffect, useRef, useState } from "react";
import { serviceOptions } from "@/lib/contact-options";

type Status = "idle" | "sending" | "sent" | "not-configured" | "error";
type Errors = Partial<Record<"name" | "email" | "website" | "service" | "message", string[]>>;

const fieldCls = "entry";

export function ContactForm({ email, whatsappUrl, directEmail }: { email: string; whatsappUrl: string; directEmail: boolean }) {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const form = useRef<HTMLFormElement>(null);
  const startedAt = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Validation runs on the server with Zod (one schema, no Zod in the browser bundle).
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (directEmail) {
      const service = serviceOptions.find((item) => item.value === data.service)?.label;
      const body = [
        "Hi Ritam,", "", data.message, "",
        data.website && `Website: ${data.website}`, data.name, data.email,
      ].join("\n");
      const href = `mailto:${email}?subject=${encodeURIComponent("Project enquiry — " + service)}&body=${encodeURIComponent(body)}`;
      setDraft(href);
      window.location.href = href;
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Errors };
      if (res.ok && json.ok) {
        setStatus("sent");
        form.current?.reset();
      } else if (json.error === "not-configured") {
        setStatus("not-configured");
      } else if (json.fieldErrors) {
        setErrors(json.fieldErrors);
        setStatus("idle");
        const first = (["name", "email", "website", "service", "message"] as const).find((k) => json.fieldErrors?.[k]);
        if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const err = (k: keyof Errors) => errors[k]?.[0];
  const describe = (k: keyof Errors) => (err(k) ? `${k}-error` : undefined);

  return (
    <form ref={form} onSubmit={onSubmit} noValidate={!directEmail} onChange={() => setDraft("")} className="grid gap-6" aria-describedby="form-status">
      {directEmail && <p className="text-muted">This opens a draft in your email app. You can review it before sending.</p>}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-[14px] font-medium text-bone">Your name</label>
          <input id="name" name="name" autoComplete="name" required className={fieldCls} aria-invalid={!!err("name")} aria-describedby={describe("name")} />
          {err("name") && <p id="name-error" className="mt-2 text-[15px] text-pink">{err("name")}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-[14px] font-medium text-bone">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required className={fieldCls} aria-invalid={!!err("email")} aria-describedby={describe("email")} />
          {err("email") && <p id="email-error" className="mt-2 text-[15px] text-pink">{err("email")}</p>}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="website" className="mb-2 block text-[14px] font-medium text-bone">
            Current website <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id="website" name="website" inputMode="url" autoComplete="url" placeholder="example.com" className={fieldCls} aria-invalid={!!err("website")} aria-describedby={describe("website")} />
          {err("website") && <p id="website-error" className="mt-2 text-[15px] text-pink">{err("website")}</p>}
        </div>
        <div>
          <label htmlFor="service" className="mb-2 block text-[14px] font-medium text-bone">What do you need?</label>
          <select id="service" name="service" required defaultValue="" className={fieldCls} aria-invalid={!!err("service")} aria-describedby={describe("service")}>
            <option value="" disabled>Choose one</option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          {err("service") && <p id="service-error" className="mt-2 text-[15px] text-pink">{err("service")}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-[14px] font-medium text-bone">About the project</label>
        <textarea id="message" name="message" rows={4} required placeholder="What does your business do, and what should the website or SEO work achieve?" className={fieldCls} aria-invalid={!!err("message")} aria-describedby={describe("message")} />
        {err("message") && <p id="message-error" className="mt-2 text-[15px] text-pink">{err("message")}</p>}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="company_url">Leave this empty</label>
        <input id="company_url" name="company_url" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={startedAt} type="hidden" name="started_at" />

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status === "sending"}
          className="pill pill-primary disabled:opacity-60"
        >
          {directEmail ? "Open email draft" : status === "sending" ? "Sending…" : "Send message"} <span aria-hidden="true" className="pill-arrow">→</span>
        </button>
        <p id="form-status" role="status" aria-live="polite" className="text-[15px]">
          {draft && <span className="text-muted">No email app? <a href={draft} className="underline">Reopen the draft</a> or email {email} from your inbox.</span>}
          {status === "sent" && <span className="text-bone">Thanks. Your message is on its way. I&apos;ll reply by email.</span>}
          {status === "not-configured" && (
            <span className="text-muted">
              The form isn&apos;t connected yet. Please email{" "}
              <a className="text-bone underline underline-offset-4" href={`mailto:${email}`}>{email}</a> or{" "}
              <a className="text-bone underline underline-offset-4" href={whatsappUrl} target="_blank" rel="noopener">message me on WhatsApp</a>.
            </span>
          )}
          {status === "error" && (
            <span className="text-pink">
              Something went wrong. Please email <a className="underline underline-offset-4" href={`mailto:${email}`}>{email}</a> instead.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
