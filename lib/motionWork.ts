/* The twelve sample pieces on the home page's "Design in Motion" ribbon. Each
   card opens its own page at /motion/<slug> (app/motion/[slug]).

   These are concept pieces made to show the kind of work the studio does.
   The brands on them are the made-up names from lib/templates.ts, and every
   page says so, so none of them reads as a real client. Images live in
   public/images/motion and are 1400x1000. The order here is the ribbon's. */

export type MotionWork = {
  slug: string;
  /** Short name on the card list and in the page title. */
  title: string;
  /** What kind of piece it is, e.g. "Instagram post". */
  kind: string;
  /** The made-up brand on it. */
  brand: string;
  /** The service it belongs to: a slug from lib/motionServices.ts. */
  service: string;
  img: string;
  alt: string;
  /** One-paragraph summary under the headline. */
  intro: string;
  /** What went into it and why, a few short points. */
  points: { t: string; b: string }[];
};

const img = (slug: string) => `/images/motion/${slug}.webp`;

export const MOTION_WORK: MotionWork[] = [
  {
    slug: "website",
    title: "A website that books meetings",
    kind: "Website design",
    brand: "Bennett Home Group",
    service: "print-digital-marketing",
    img: img("website"),
    alt: "A real estate website shown on a desktop browser and a phone",
    intro: "A neighborhood real estate site built to turn visitors into booked calls, designed for the phone first and the desktop second.",
    points: [
      { t: "One clear next step", b: "Every screen points to the same action, schedule a meeting, so visitors never wonder what to do." },
      { t: "Built for phones", b: "Most home searches start on a phone, so the mobile layout was designed first, not squeezed down later." },
      { t: "Local from top to bottom", b: "Neighborhood pages and listing sections help the site show up when people search the area." },
    ],
  },
  {
    slug: "report",
    title: "A monthly report you can read in a minute",
    kind: "Marketing report",
    brand: "Collins & Co",
    service: "digital-advertising",
    img: img("report"),
    alt: "A dark dashboard showing leads, cost per lead, email open rate and reach",
    intro: "Every client gets a plain-language monthly report: what came in, what it cost and what we are changing next month.",
    points: [
      { t: "Four numbers first", b: "Leads, cost per lead, email open rate and reach sit at the top, with the change from last month." },
      { t: "Leads by channel", b: "A simple bar list shows which channel brought in the most enquiries, so budget follows results." },
      { t: "Top post", b: "The best-performing piece of the month is called out, so the next month's content builds on it." },
    ],
  },
  {
    slug: "ig-post",
    title: "A \"Just Listed\" post that stops the scroll",
    kind: "Instagram post",
    brand: "Bennett Home Group",
    service: "social-media-management",
    img: img("ig-post"),
    alt: "An Instagram post announcing a new home listing with a bright living room photo",
    intro: "A listing announcement written and designed for the feed: one strong photo, a short headline and the details buyers look for.",
    points: [
      { t: "Headline over the photo", b: "A short, warm line in the brand's serif makes the post read like the brand, not like an MLS feed." },
      { t: "Details in one line", b: "Beds, baths, the pool and the open house time, all readable without opening the caption." },
      { t: "Caption and hashtags", b: "A caption that invites people to the open house, with local hashtags to reach nearby buyers." },
    ],
  },
  {
    slug: "brand",
    title: "A brand board for a growing team",
    kind: "Brand identity",
    brand: "Reyes Realty Group",
    service: "branding-strategy",
    img: img("brand"),
    alt: "A brand board with a teal and gold logo, colour swatches, typefaces and a business card",
    intro: "A logo, colour palette and type system that make every post, sign and flyer instantly recognisable as one brand.",
    points: [
      { t: "Logo and tagline", b: "A mountain mark and a confident wordmark, with the line \"For smart, confident moves\"." },
      { t: "Five-colour palette", b: "Deep teal, bronze, gold, ink and ivory, each with its code so print and screens match." },
      { t: "Two typefaces", b: "A serif for headlines and a clean sans for everything else, chosen to read well at any size." },
    ],
  },
  {
    slug: "email",
    title: "A newsletter people open",
    kind: "Email newsletter",
    brand: "Collins & Co",
    service: "email-marketing",
    img: img("email"),
    alt: "A market update newsletter open in an inbox, showing three headline figures",
    intro: "A monthly market update that keeps past clients and leads warm, built around three numbers anyone can understand.",
    points: [
      { t: "A subject line that promises something", b: "\"The spring market, in three numbers\" tells readers exactly what they will get." },
      { t: "Three numbers, not thirty", b: "Median price, days on market and homes sold, with one button to the full report." },
      { t: "On brand in the inbox", b: "The same colours and type as the website, so the email feels like the business." },
    ],
  },
  {
    slug: "reels",
    title: "Reels and Stories for two local businesses",
    kind: "Short-form video",
    brand: "Lumen Salon & Meridian Charters",
    service: "content-creation",
    img: img("reels"),
    alt: "Two phones, one showing a salon Reel and one showing a yacht charter Story",
    intro: "Short vertical video that shows the work in seconds: a salon's colour transformation and a charter company's summer booking push.",
    points: [
      { t: "Hook in the first second", b: "Bold on-screen text tells viewers what they are about to see before they can scroll away." },
      { t: "Story with a button", b: "The charter Story ends on a sticker that links straight to the booking dates." },
      { t: "Filmed to be reused", b: "Each shoot is planned so the clips also become posts, ads and email headers." },
    ],
  },
  {
    slug: "search-ad",
    title: "A search ad, and the page that ranks under it",
    kind: "Google search ad",
    brand: "Reyes Realty Group",
    service: "digital-advertising",
    img: img("search-ad"),
    alt: "A search results page with a sponsored real estate ad and a neighborhood guide below it",
    intro: "Paid and organic search working together: an ad for people ready to tour, and a neighborhood guide for people still deciding.",
    points: [
      { t: "An ad that matches the search", b: "\"Studio City Homes for Sale\" answers the exact search, with links to listings, valuations and open houses." },
      { t: "Organic content underneath", b: "A neighborhood guide ranks for the same search, so the brand shows up twice." },
      { t: "Answers to common questions", b: "Guide sections are written around the questions people actually ask about the area." },
    ],
  },
  {
    slug: "print",
    title: "Open house print that matches the brand",
    kind: "Print collateral",
    brand: "Hartwell Real Estate Team",
    service: "print-digital-marketing",
    img: img("print"),
    alt: "An open house flyer, a postcard with a QR code and business cards laid on a table",
    intro: "A flyer, a postcard and business cards designed as one set, with a QR code that turns paper into online leads.",
    points: [
      { t: "Open house flyer", b: "A big photo, the date and time in large type and the key details buyers ask about." },
      { t: "Postcard with a QR code", b: "\"Thinking of selling?\" sends neighbours to a free home valuation in one scan." },
      { t: "Business cards", b: "Two-sided cards in the same colours and type, so every handout looks like the same team." },
    ],
  },
  {
    slug: "profile",
    title: "An Instagram feed that looks like one brand",
    kind: "Social media profile",
    brand: "Reyes Realty Group",
    service: "social-media-management",
    img: img("profile"),
    alt: "An Instagram profile with a grid of branded posts in teal, gold and ivory",
    intro: "A feed planned as a whole: listings, tips, quotes and market updates in one colour system, so the profile itself sells.",
    points: [
      { t: "A mix that keeps people following", b: "Just sold, new listings, staging tips, market updates and Q&As, not listing after listing." },
      { t: "Clear bio and highlights", b: "Who they help and where, with highlights for listings, sold homes, tips and the team." },
      { t: "Brand colours on every tile", b: "The palette from the brand board ties the grid together at a glance." },
    ],
  },
  {
    slug: "meta-ad",
    title: "A Facebook ad for seller leads",
    kind: "Facebook ad",
    brand: "Hartwell Real Estate Team",
    service: "digital-advertising",
    img: img("meta-ad"),
    alt: "A Facebook ad asking homeowners what their home is worth over a Los Angeles sunset",
    intro: "A lead ad aimed at local homeowners, offering a free home valuation in exchange for a few details.",
    points: [
      { t: "A question that gets attention", b: "\"What's your home worth?\" speaks to every homeowner who has wondered." },
      { t: "A low-effort offer", b: "\"Get your number in 60 seconds\" makes the next step feel easy." },
      { t: "Tracked to real enquiries", b: "Every lead is tracked from the ad to the inbox, so spend follows what works." },
    ],
  },
  {
    slug: "calendar",
    title: "A month of content, planned in advance",
    kind: "Content calendar",
    brand: "Bennett Home Group",
    service: "social-media-management",
    img: img("calendar"),
    alt: "A monthly content calendar with posts, Reels, emails and ads planned on each day",
    intro: "A monthly plan clients approve once, covering posts, Reels, Stories, emails and ads, so nothing goes out last minute.",
    points: [
      { t: "Every channel in one view", b: "Posts, Reels, Stories, emails, ads and blogs share one calendar, colour-coded by type." },
      { t: "A steady rhythm", b: "Something goes out most days, with the bigger pieces spread across the month." },
      { t: "Approved up front", b: "Clients review the month at once, then we handle the posting and replies." },
    ],
  },
  {
    slug: "maps",
    title: "A business profile that wins local searches",
    kind: "Google Business Profile",
    brand: "Bennett Home Group",
    service: "digital-advertising",
    img: img("maps"),
    alt: "A business listing on a map showing a five-star rating, hours and contact buttons",
    intro: "A complete, well-reviewed business profile so the brand shows up on the map when people search nearby.",
    points: [
      { t: "Everything filled in", b: "Hours, phone, website, service area and photos, so the profile looks active and trusted." },
      { t: "Reviews that keep coming", b: "A simple follow-up after every closing turns happy clients into five-star reviews." },
      { t: "Pinned to the neighborhood", b: "The right category and area help the business appear in local map results." },
    ],
  },
];
