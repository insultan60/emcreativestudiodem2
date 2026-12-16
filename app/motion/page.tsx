import type { Metadata } from "next";
import Script from "next/script";
import { HTML } from "@/components/pages/motion";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";
// Base sheet: nav, footer, section chrome and the service rows.
import "../services/page.css";
import "./motion.css";
// Gallery cards for the "Sample work" section.
import "./[slug]/work.css";
// Phone-only refinements shared by every route; after the page sheet so it wins.
import "../mobile.css";
// Site-wide aqua accent; after the page sheet and mobile.css so it wins.
import "../accent.css";

/* The studio and its six services in full. The home page's "Design in
   Motion" carousel ends on six service cards, each linking to its section
   here (/motion#<slug>). */
export const metadata: Metadata = {
  title: "Studio & Services — The EM Creative Studio",
  description:
    "A full-service marketing studio in Los Angeles since 2019. Social media, branding, content, email, print and digital advertising under one brand, and what each one includes.",
  alternates: { canonical: "/motion" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [breadcrumbs([["Studio & Services", "/motion"]])],
        }}
      />
      <div dangerouslySetInnerHTML={{ __html: HTML }} />
      <Script src="/scripts/nav.js" strategy="afterInteractive" />
      <Script src="/scripts/pages/motion.js" strategy="afterInteractive" />
    </>
  );
}
