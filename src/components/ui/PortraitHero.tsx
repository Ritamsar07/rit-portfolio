"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { isPlaceholder } from "@/content/types";
import { mountPortrait } from "./portrait-scene";

const copy = {
  home: "Home", links: "Links", email: "Email", projects: "Projects", about: "About me", contact: "Contacts",
  title: "Web dev, SEO, AEO & GEO",
  request: "Leave a request", menu: "Menu", close: "Close", privacy: "Privacy",
  note: "The portrait responds to your pointer in this browser. It uses a photo of Ritam and never accesses your camera. Email and WhatsApp links open their respective apps. You choose whether to send a message.",
};

const social = [
  ["GitHub", site.social.github],
  ["LinkedIn", site.social.linkedin],
  ["WhatsApp", site.contact.whatsappUrl],
  ["Call me", "tel:" + site.contact.phoneE164],
];

const email = isPlaceholder(site.contact.email) ? "" : site.contact.email;

function Roll({ children }: { children: string }) {
  return <span className="roll"><span>{children}</span></span>;
}

export function PortraitHero() {
  const hero = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const privacy = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (hero.current) return mountPortrait(hero.current);
  }, []);

  const links = (mobile = false) => (
    <nav aria-label="Portfolio" className="studio-links" onClick={() => menu.current?.close()}>
      {mobile && <a href="#name" aria-current="page" onClick={event => {
        event.preventDefault();
        window.scrollTo({ top: 0 });
      }}>{copy.home}</a>}
      <a href="#work"><Roll>{copy.projects}</Roll></a>
      <Link href="/about"><Roll>{copy.about}</Roll></Link>
      <Link href="/contact"><Roll>{copy.contact}</Roll></Link>
    </nav>
  );
  const networks = (
    <div className="studio-social">
      {social.map(([label, url]) => (
        <a href={url} key={url} target={url.startsWith("https") ? "_blank" : undefined} rel="noopener">
          <Roll>{label}</Roll>
        </a>
      ))}
    </div>
  );

  return (
    <section ref={hero} className="hero" aria-labelledby="name">
      <div className="studio-portrait" aria-hidden="true">
        <div className="studio-art">
          <Image className="studio-ghost" alt="" src="/ritam-studio.webp" width={1254} height={1254} unoptimized preload />
          <Image className="studio-depth" src="/portrait-depth.png" width={256} height={256} alt="" unoptimized loading="eager" hidden />
          <div className="studio-paper" />
          <svg className="studio-wire"><path /></svg>
          <div className="studio-mask">
            <canvas className="studio-print" />
            <canvas className="studio-static" hidden />
          </div>
          <span className="studio-tag">Ritam Sarkar</span>
        </div>
      </div>

      <div className="studio-top">
        <Link className="studio-brand" href="/" aria-label="Ritam Sarkar, home">
          <svg width="40" height="28" viewBox="0 0 40 28" fill="currentColor" aria-hidden="true">
            <path d="M0 0h38v6H0zm0 13 6-6 32 15-3 6L6 14v14H0Z"/>
          </svg>
          <span>Ritam<br/>Sarkar</span>
        </Link>
        <a className="studio-email" href={`mailto:${email}`}><Roll>{email}</Roll></a>
        {networks}
        {links()}
      </div>

      <div className="studio-name">
        <h1 id="name" aria-label={site.name}>
          <span><span>Ritam<i className="studio-dot" /></span></span>
          <span><span>Sarkar</span></span>
        </h1>
        <p><span>{copy.title}</span></p>
      </div>

      <div className="studio-bottom">
        <Link href="/contact" className="studio-request">
          <span className="studio-thumbs" aria-hidden="true">
            <Image src="/ritam-studio.webp" width={1254} height={1254} unoptimized alt="" />
            <Image src="/work/sam-studio/desktop.webp" width={1440} height={900} sizes="92px" alt="" />
            <Image src="/work/gaming-lounge/desktop.webp" width={1440} height={900} sizes="92px" alt="" />
          </span>
          <Roll>{copy.request}</Roll>
          <i aria-hidden="true" />
        </Link>
        <button className="studio-mobile-menu" onClick={() => menu.current?.showModal()} aria-haspopup="dialog"><i />{copy.menu}</button>
        <button className="studio-privacy" onClick={() => privacy.current?.showModal()} aria-haspopup="dialog"><Roll>{copy.privacy}</Roll></button>
        <span className="studio-credit">© {site.name}, {site.copyrightYear}</span>
      </div>

      <dialog ref={menu} className="studio-dialog studio-sheet" aria-label={copy.menu}
        onClick={event => { if (event.target === menu.current) menu.current.close(); }}>
        <div className="studio-sheet-content">
          <button className="studio-sheet-close" onClick={() => menu.current?.close()} aria-label={copy.close}><i /></button>
          {links(true)}
          <div className="studio-directory">
            <div><span>{copy.links}:</span>{networks}</div>
            <div>
              <span>{copy.email}:</span>
              <a href={`mailto:${email}`}>{email}</a>
              <button onClick={() => privacy.current?.showModal()}>{copy.privacy}</button>
            </div>
          </div>
          <Link href="/contact" className="studio-request" onClick={() => menu.current?.close()}>
            <span className="studio-thumbs" aria-hidden="true">
              <Image src="/ritam-studio.webp" width={1254} height={1254} unoptimized alt="" />
            </span>
            <Roll>{copy.request}</Roll><i aria-hidden="true" />
          </Link>
        </div>
      </dialog>
      <dialog ref={privacy} className="studio-dialog" aria-label={copy.privacy} onClick={event => {
        // Close on a click on the backdrop, as the menu does. The dialog's own
        // padding is inside its box, so a click there keeps it open.
        const box = event.currentTarget.getBoundingClientRect();
        const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
        if (event.target === event.currentTarget && outside) event.currentTarget.close();
      }}>
        <button onClick={() => privacy.current?.close()}>{copy.close} ×</button>
        <p>{copy.note}</p>
      </dialog>
      <span className="studio-pointer" aria-hidden="true"/>
    </section>
  );
}
