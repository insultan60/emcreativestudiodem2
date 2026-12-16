import { navLinks } from "../nav";
import { FOOTER_HTML } from "../footer";
import { SERVICES } from "@/lib/details";
import { MOTION_SERVICES, type MotionService } from "@/lib/motionServices";
import { SAMPLES_GRID } from "./motionWork";

/* Body markup for /motion: the studio and its six services in full. The home
 * page's "Design in Motion" carousel ends on these six cards, and each one
 * links to its section here (/motion#<slug>).
 *
 *   1. The studio intro: the split spread that used to sit under the home
 *      page's first screen (EST 2019, the EM STUDIO wordmark, the promise and
 *      the headline figures), now this page's opening.
 *   2. The six services, one row each: the home deck's pitch, everything
 *      included, and a link to the service's own page.
 *   3. A booking call to action, then the footer.
 *
 * Base sheet: app/services/page.css (nav, footer, section chrome, .svc-row);
 * this page's own pieces are in app/motion/motion.css. Behaviour:
 * public/scripts/nav.js and public/scripts/pages/motion.js. */

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const ARW = `<svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg>`;
const CROWN = `<svg class="crown" viewBox="0 0 120 74"><use href="#crown"/></svg>`;

// /services/social-media-management is hand-built
// (components/pages/serviceDetail.ts) rather than listed in lib/details.ts,
// so its included items are copied from that page. Keep them in step.
const SOCIAL_INCL = [
  { t: "Content Calendar", b: "A month planned in advance across every platform you’re active on, so nothing goes out last-minute." },
  { t: "Custom Captions", b: "Written in your brand voice, not a generic template swapped in and out every week." },
  { t: "Hashtag & Keyword Strategy", b: "Researched and refreshed as trends move, tuned to your specific market." },
  { t: "Community Management", b: "Comments, DMs and mentions answered like a real person is behind the account, because one is." },
  { t: "Platform-Native Editing", b: "Reels, Stories and static posts formatted for how each platform actually performs." },
  { t: "Monthly Performance Report", b: "Plain-English numbers: what grew, what didn’t, and what we’re changing next." },
];

function included(slug: string): { t: string; b: string }[] {
  if (slug === "social-media-management") return SOCIAL_INCL;
  const d = SERVICES.find((s) => s.slug === slug);
  if (!d) throw new Error(`No service in lib/details.ts for /motion: ${slug}`);
  return d.incl.cards;
}

const row = (s: MotionService) => {
  const href = `/services/${s.slug}`;
  return `<article class="svc-row mo-row" id="${s.slug}" data-rise>
        <div class="svc-row__panel">
          <img class="svc-row__img" src="${s.img}" alt="${esc(s.alt)}" loading="lazy" decoding="async">
        </div>
        <div class="svc-row__content">
          <span class="svc-row__no">${s.no} / ${esc(s.tag)}</span>
          <h3 class="svc-row__ttl"><a href="${href}">${esc(s.name)}</a></h3>
          <p class="svc-row__body">${esc(s.blurb)}</p>
          <p class="mo-incl__hd">What&rsquo;s included</p>
          <ul class="mo-incl">
            ${included(s.slug)
              .map((c) => `<li><b>${esc(c.t)}</b><span>${esc(c.b)}</span></li>`)
              .join("\n            ")}
          </ul>
          <a class="svc-row__link" href="${href}">More on ${esc(s.card)} ${ARW}</a>
        </div>
      </article>`;
};

export const HTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="arw" viewBox="0 0 17 10">
    <path d="M0 5h15M11 1l4 4-4 4" stroke="currentColor" stroke-width="1.4" fill="none"/>
  </symbol>
  <symbol id="crown" viewBox="0 0 120 74">
    <path d="M8 68 C4 48 6 22 10 8 L24 37 L38 13 L49 33 L60 5 L71 33 L82 13 L96 37 L110 8 C114 22 116 48 112 68"
          stroke-width="6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M20 53 C36 45 66 44 88 50 C96 52 97 58 90 60 C74 66 42 66 25 61 C19 59 16 56 20 53"
          stroke-width="6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
</svg>

<!-- ============================== NAV ========================== -->
<header class="nav">
  <div class="nav-pill">
    <a class="brand" href="/"><img src="/images/logo-em.svg" alt="The EM Creative Studio" width="2000" height="2000"></a>
    <div class="nav-collapse">
      ${navLinks("/services")}
    </div>
    <div class="nav-collapse">
      <a class="btn btn--dark" href="/contact">
        Start a project ${ARW}
      </a>
    </div>
  </div>
</header>

<!-- ========================== STUDIO INTRO =========================
     Moved here from under the home page's first screen. A split spread: on
     the left the small facts over a huge wordmark; on the right the promise
     over an image panel with the headline figures. The figures match the
     home page's hero and stats sections; keep them in step. -->
<section class="ed-intro" aria-labelledby="moTitle">
  <div class="ed-intro__left">
    <div class="ed-intro__meta">
      <p class="ed-mono ed-intro__est">EST <span aria-hidden="true"></span> 2019</p>
      <div class="ed-intro__notes">
        <p class="ed-mono">Full-service marketing<br>studio, Los Angeles</p>
        <p class="ed-mono">We run your social, content,<br>ads and email under one<br>brand, so you can get back<br>to running the business</p>
      </div>
    </div>
    <p class="ed-intro__mark" aria-hidden="true">EM<br>STUDIO<sup>&copy;</sup></p>
    <a class="ed-intro__cta" href="/contact#book">
      <span class="ed-mono">(book a call)</span>
      <span class="ed-intro__line" aria-hidden="true"></span>
    </a>
  </div>
  <div class="ed-intro__right">
    <h1 class="ed-intro__hl" id="moTitle">We build marketing that grows your business</h1>
    <div class="ed-intro__panel">
      <img src="/images/steps/listen.webp" alt="The EM Creative Studio team planning a client campaign around a laptop" loading="eager" decoding="async">
      <ul class="ed-intro__stats">
        <li><b>98%</b><span class="ed-mono">client retention</span></li>
        <li><b>7 yrs</b><span class="ed-mono">marketing in LA</span></li>
        <li><b>6</b><span class="ed-mono">services, one team</span></li>
      </ul>
    </div>
  </div>
</section>

<!-- ============================== SERVICES ========================= -->
<section class="sec" id="services">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <span class="eyebrow" data-rise>${CROWN} What we do</span>
        <h2 class="h2" data-rise>All your marketing, <span class="tint">one studio</span></h2>
      </div>
      <p class="lede" data-rise>Most agencies hand you a channel. We run your whole marketing: social, content, email, ads and print, under one brand, so every post, campaign and listing launch says the same thing.</p>
    </div>

    <div class="svc-rows">
      ${MOTION_SERVICES.map(row).join("\n\n      ")}
    </div>
  </div>
</section>

<!-- =========================== SAMPLE WORK ======================
     The twelve pieces from the home page's ribbon; each has its own page. -->
<section class="sec sec--linen" id="samples">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <span class="eyebrow" data-rise>${CROWN} Sample work</span>
        <h2 class="h2" data-rise>What it <span class="tint">looks like</span></h2>
      </div>
      <p class="lede" data-rise>Concept pieces across every service: sites, posts, ads, email, print and reporting. The brands on them are illustrative.</p>
    </div>
    ${SAMPLES_GRID}
  </div>
</section>

<!-- ============================== CTA ========================= -->
<section class="sec sec--linen cta-end" id="cta">
  <div class="wrap">
    <div class="row">
      <div>
        <span class="eyebrow" data-rise>${CROWN} Ready When You Are</span>
        <h2 class="h2" data-rise>One team for all of it. <span class="tint">Let&rsquo;s talk.</span></h2>
      </div>
      <div data-rise>
        <a class="btn btn--dark" href="/contact#book">
          Book a 30-minute call ${ARW}
        </a>
      </div>
    </div>
  </div>
</section>

<!-- =========================== FOOTER ========================== -->
${FOOTER_HTML}`;
