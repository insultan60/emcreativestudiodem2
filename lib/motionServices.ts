/* The six services the home page's "Design in Motion" carousel lands on, in
   the order of the home services deck (01 Social ... 06 Ads).

   The carousel (components/MotionShowcase.tsx) shows them as its closing
   cards, each linking to /motion#<slug>; /motion (components/pages/motion.ts)
   gives each one a full section under that anchor, with what's included
   pulled from lib/details.ts. Kept apart from lib/details.ts so the
   client-side carousel does not pull that whole file into the home bundle.

   The blurbs are the home services deck's copy; keep the two in step. */

export type MotionService = {
  /** Anchor on /motion, and the /services/<slug> page. */
  slug: string;
  no: string;
  tag: string;
  name: string;
  /** Short label for the carousel card and the "More on ..." link. */
  card: string;
  /** The carousel tile: a sample of this kind of work (public/images/motion). */
  tile: string;
  /** The photo for this service's row on /motion. */
  img: string;
  alt: string;
  blurb: string;
};

export const MOTION_SERVICES: MotionService[] = [
  {
    slug: "social-media-management",
    no: "01",
    tag: "Social",
    name: "Social Media Management",
    card: "Social Media",
    tile: "/images/motion/ig-post.webp",
    img: "/images/stock/social-media.webp",
    alt: "Smartphone showing a folder of social media apps",
    blurb: "We plan, create and post for you, then reply to comments, so your feed stays active and your following keeps growing.",
  },
  {
    slug: "branding-strategy",
    no: "02",
    tag: "Brand",
    name: "Branding & Strategy",
    card: "Branding",
    tile: "/images/motion/brand.webp",
    img: "/images/stock/branding.webp",
    alt: "Designer working with colour swatches and a drawing tablet",
    blurb: "A clear look, voice and plan, so every post, ad and flyer feels unmistakably yours.",
  },
  {
    slug: "content-creation",
    no: "03",
    tag: "Content",
    name: "Content Creation",
    card: "Content",
    tile: "/images/motion/reels.webp",
    img: "/images/stock/camera.webp",
    alt: "Camera and lenses ready for a content shoot",
    blurb: "Reels, stories, branded graphics, listing content, and lifestyle visuals that stop the scroll.",
  },
  {
    slug: "email-marketing",
    no: "04",
    tag: "Email",
    name: "Email Marketing",
    card: "Email",
    tile: "/images/motion/email.webp",
    img: "/images/stock/email.webp",
    alt: "Mail app icon with a new message badge",
    blurb: "Drip campaigns, newsletters, segmentation and automations that nurture leads into closed deals.",
  },
  {
    slug: "print-digital-marketing",
    no: "05",
    tag: "Print",
    name: "Print & Digital Marketing",
    card: "Print & Digital",
    tile: "/images/motion/print.webp",
    img: "/images/stock/print.webp",
    alt: "Offset printing press producing printed materials",
    blurb: "Flyers, brochures, postcards and digital collateral that make your listings impossible to ignore.",
  },
  {
    slug: "digital-advertising",
    no: "06",
    tag: "Ads",
    name: "Digital Advertising",
    card: "Advertising",
    tile: "/images/motion/meta-ad.webp",
    img: "/images/stock/analytics.webp",
    alt: "Laptop screen showing marketing analytics charts",
    blurb: "Meta and Google ads aimed at the right people, tracked to real enquiries, with fresh creative every two weeks.",
  },
];
