import type { Metadata } from "next";
import Script from "next/script";
import Snow from "@/components/Snow";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  // Without this every per-page `alternates.canonical` stays relative, and a
  // relative canonical is the same as no canonical at all.
  metadataBase: new URL(SITE_URL),
  title: "The EM Creative Studio — Brands that earn their crown",
  description:
    "SEO, web design and brand systems for companies that refuse to blend in. A boutique creative studio in Los Angeles.",
  // Shared by every page. No og:title or og:description here on purpose: a
  // value set in the layout would be every page's, and without one WhatsApp,
  // LinkedIn and Facebook read each page's own <title> and description. The
  // image is app/opengraph-image.tsx.
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  // Every route inherits this. The template viewer pages override it with
  // noindex (app/templates/[slug]/page.tsx), since they are demo sites.
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning is for the js-words class below and nothing
    // else. The script adds it during parse, so the DOM React hydrates against
    // already carries a class React never rendered, which it reports as a
    // mismatch on <html>. Rendering the class server-side instead would defeat
    // the point of it: with JS off, nothing would ever remove it and
    // html.js-words [data-words]{visibility:hidden} would hide every headline
    // on the site for good. The flag reaches this element's own attributes
    // only, not its children, so a real mismatch anywhere below still reports.
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Set during parse, before the body paints, so the headline can be
            held back until its word-split has run - see the html.js-words rule
            in the stylesheets. Gating on a class the script itself adds means a
            browser with no JS never hides anything, and the timeout is the
            backstop if a page's split throws before it adds .words-in. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js-words');" +
              "setTimeout(function(){document.documentElement.classList.remove('js-words')},2000);",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400..800&family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      {/* No stylesheet and no boot class here on purpose. globals.css is the
          HOME PAGE's stylesheet - it styles the hero, the crown, the fluid sky
          and the shot plate, and it claims generic names like .hero and .h2
          that the inner pages define differently. Each route imports the sheet
          it was designed against instead, so the pages cannot restyle each
          other. nav-boot goes with it: it holds the nav closed for the crown
          intro, which only the home page plays. */}
      {/* Same reason as <html> above: SiteBody adds nav-boot here from an
          inline script during parse, so the DOM React hydrates against carries
          a class React never rendered. It cannot be rendered here instead -
          that is the very thing the note above rules out. One level deep, so
          nothing inside the body is excused from hydration checking. */}
      <body suppressHydrationWarning>
        {children}
        <Snow />
        {/* Phones only: slides the nav badge away while scrolling down so it
            stops covering headings. Every route has the same nav, so it is
            loaded once here rather than from each page. */}
        <Script src="/scripts/navAutohide.js" strategy="afterInteractive" />
        {/* Phones only: the full-screen menu panel and its button. */}
        <Script src="/scripts/navMenu.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
