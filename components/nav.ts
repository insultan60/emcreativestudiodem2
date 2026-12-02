/* Primary nav, shared by every page. Each top link still goes to its hub page;
   on desktop, hovering or tabbing into it opens a panel of sublinks with a
   one-line note on each, so a visitor can see what is behind it before they
   click. On phones public/scripts/navMenu.js builds its menu from the top
   links (a.nav-top) only. Styles: "NAV DROPDOWNS" in app/globals.css. */

type Sub = { name: string; href: string; note: string };
type Item = { name: string; href: string; subs?: Sub[] };

const ITEMS: Item[] = [
  {
    name: "Services",
    href: "/services",
    subs: [
      { name: "Social Media Management", href: "/services/social-media-management", note: "Planned, posted and answered for you" },
      { name: "Content Creation", href: "/services/content-creation", note: "Reels, photos and graphics that stop the scroll" },
      { name: "Digital Advertising", href: "/services/digital-advertising", note: "Meta and Google ads tracked to real leads" },
      { name: "Email Marketing", href: "/services/email-marketing", note: "Newsletters and follow-ups that keep you top of mind" },
      { name: "Print & Digital Marketing", href: "/services/print-digital-marketing", note: "Flyers, mailers and listing pieces" },
      { name: "Branding & Strategy", href: "/services/branding-strategy", note: "One clear look, voice and plan" },
      { name: "Website Design", href: "/services/website-design", note: "Sites built to turn visits into calls" },
      { name: "SEO & Local Search", href: "/services/seo", note: "Show up when people search nearby" },
    ],
  },
  {
    name: "Industries",
    href: "/industries",
    subs: [
      { name: "Real Estate", href: "/industries/real-estate-marketing", note: "Agents, teams and brokerages" },
      { name: "Loan Officers", href: "/industries/loan-officer-marketing", note: "Referral-ready brands for lenders" },
      { name: "Law Firms", href: "/industries/law-firm-marketing", note: "Trust-first marketing for practices" },
      { name: "Fitness Studios", href: "/industries/fitness-studio-marketing", note: "Fill classes and keep members" },
      { name: "Hair Salons", href: "/industries/hair-salon-marketing", note: "Keep the chairs booked" },
      { name: "Boats & Yachts", href: "/industries/yacht-marketing", note: "Charters, sales and brokers" },
      { name: "Event Venues", href: "/industries/event-venue-marketing", note: "Turn tours into booked dates" },
    ],
  },
  {
    name: "Work",
    href: "/work",
    subs: [
      { name: "Case Studies", href: "/work", note: "Brands we have grown, and how" },
      { name: "Website Templates", href: "/templates", note: "Try a live site before it is yours" },
      { name: "Client Reviews", href: "/testimonials", note: "In our clients' own words" },
    ],
  },
  {
    name: "Packages",
    href: "/packages",
    subs: [
      { name: "Marketing Packages", href: "/packages", note: "Monthly plans for every stage" },
      { name: "SEO Plans", href: "/services/seo", note: "Separate plans for getting found" },
      { name: "Find Your Package", href: "/#quiz", note: "Three questions, one recommendation" },
    ],
  },
  {
    name: "About",
    href: "/about",
    subs: [
      { name: "Our Studio", href: "/about", note: "Who we are and how we work" },
      { name: "Meet the Team", href: "/about#team", note: "The people behind your brand" },
      { name: "Blog", href: "/blog", note: "Marketing ideas you can use today" },
    ],
  },
  { name: "Contact", href: "/contact" },
];

const amp = (s: string) => s.replace(/&/g, "&amp;");
const CHEV = `<svg class="nav-chev" width="9" height="6" viewBox="0 0 9 6" aria-hidden="true"><path d="M1 1l3.5 3.5L8 1" stroke="currentColor" stroke-width="1.4" fill="none"/></svg>`;

/** The <nav> block. `current` is the top-level href to mark as the page you are on. */
export function navLinks(current = ""): string {
  const items = ITEMS.map((it) => {
    const cur = it.href === current ? ' aria-current="page"' : "";
    if (!it.subs) return `        <a class="nav-top" href="${it.href}"${cur} data-hot>${it.name}</a>`;
    const subs = it.subs
      .map((s) => `<a href="${s.href}" data-hot><b>${amp(s.name)}</b><span>${amp(s.note)}</span></a>`)
      .join("");
    const wide = it.subs.length > 4 ? " nav-sub--wide" : "";
    return `        <div class="nav-item"><a class="nav-top" href="${it.href}"${cur} data-hot>${it.name}${CHEV}</a><div class="nav-sub${wide}">${subs}</div></div>`;
  }).join("\n");
  return `<nav class="nav-links" aria-label="Primary">\n${items}\n      </nav>`;
}
