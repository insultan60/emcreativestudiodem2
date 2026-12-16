import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { workHTML } from "@/components/pages/motionWork";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { MOTION_WORK } from "@/lib/motionWork";
// Base sheet: nav, footer and section chrome.
import "../../services/page.css";
import "./work.css";
// Phone-only refinements shared by every route; after the page sheet so it wins.
import "../../mobile.css";
// Site-wide aqua accent; after the page sheet and mobile.css so it wins.
import "../../accent.css";

/* One page per sample piece on the home page's "Design in Motion" ribbon. */

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return MOTION_WORK.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const w = MOTION_WORK.find((x) => x.slug === slug);
  if (!w) return {};
  return {
    title: `${w.kind}: ${w.title} — The EM Creative Studio`,
    description: w.intro,
    alternates: { canonical: `/motion/${w.slug}` },
    openGraph: { images: [{ url: w.img, width: 1400, height: 1000, alt: w.alt }] },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const w = MOTION_WORK.find((x) => x.slug === slug);
  if (!w) notFound();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [breadcrumbs([["Studio & Services", "/motion"], [w.title, `/motion/${w.slug}`]])],
        }}
      />
      <div dangerouslySetInnerHTML={{ __html: workHTML(w) }} />
      <Script src="/scripts/nav.js" strategy="afterInteractive" />
      <Script src="/scripts/pages/motion.js" strategy="afterInteractive" />
    </>
  );
}
