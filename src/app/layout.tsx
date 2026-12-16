import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Cursor } from "@/components/ui/Cursor";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import { isPlaceholder } from "@/content/types";
import { siteGraph } from "@/lib/schema";
import Script from "next/script";
import "./globals.css";

const sora = localFont({
  variable: "--font-sora",
  display: "swap",
  src: [
    { path: "../../node_modules/@fontsource/sora/files/sora-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/sora/files/sora-latin-500-normal.woff2", weight: "500" },
    { path: "../../node_modules/@fontsource/sora/files/sora-latin-600-normal.woff2", weight: "600" },
  ],
});
const jbMono = localFont({
  variable: "--font-jb-mono",
  display: "swap",
  src: "../../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2",
  weight: "400",
});

const homeTitle = `${site.name} | Freelance web developer & SEO, AEO, GEO specialist`;
const homeDescription =
  "Freelance web developer and SEO, AEO and GEO specialist. Websites that get found on Google and in AI answers, and get chosen by the people who visit.";
const gscToken = isPlaceholder(site.analytics.searchConsoleVerification) ? undefined : site.analytics.searchConsoleVerification;
const ga4Id = isPlaceholder(site.analytics.ga4MeasurementId) ? undefined : site.analytics.ga4MeasurementId;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: homeTitle, template: `%s | ${site.name}` },
  description: homeDescription,
  alternates: { canonical: "/" },
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: "/", title: homeTitle, description: homeDescription },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription },
  // Only emitted once Ritam supplies the real token (placeholder until then).
  verification: gscToken ? { google: gscToken } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#06080F",
  colorScheme: "dark",
};

// Skip the intro animation on repeat visits within a session.
const introScript = `try{var s=sessionStorage;if(s.getItem('rs-intro'))document.documentElement.classList.add('no-intro');s.setItem('rs-intro','1')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${jbMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      {/* suppressHydrationWarning: browser extensions (e.g. Grammarly) add attributes to body */}
      <body suppressHydrationWarning>
        <div className="aurora-bg" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <MotionProvider>
          <Nav />
          <main id="main" className="relative isolate z-10">
            {children}
          </main>
          <Footer />
          <Cursor />
        </MotionProvider>
        <JsonLd data={siteGraph()} />
        {ga4Id && (
          <>
            {/* GA4 loads after the page is interactive (lazyOnload), so it never costs LCP or INP. */}
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} strategy="lazyOnload" />
            <Script id="ga4" strategy="lazyOnload">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga4Id}',{anonymize_ip:true});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
