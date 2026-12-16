import { navLinks } from "../nav";
import { FOOTER_HTML } from "../footer";
import { MOTION_SERVICES } from "@/lib/motionServices";
import { MOTION_WORK, type MotionWork } from "@/lib/motionWork";

/* Body markup for /motion/<slug>: one of the twelve sample pieces from the
 * home page's "Design in Motion" ribbon. The piece large, what went into it,
 * the service it belongs to, then the next samples, a call to action and the
 * footer. Sheets: app/services/page.css (nav, footer, section chrome) and
 * app/motion/[slug]/work.css. Behaviour: nav.js and pages/motion.js. */

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const ARW = `<svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg>`;
const CROWN = `<svg class="crown" viewBox="0 0 120 74"><use href="#crown"/></svg>`;

const card = (w: MotionWork) => `<a class="wk-card" href="/motion/${w.slug}">
          <span class="wk-card__img"><img src="${w.img}" alt="" loading="lazy" decoding="async"></span>
          <span class="wk-card__kind">${esc(w.kind)}</span>
          <span class="wk-card__ttl">${esc(w.title)}</span>
        </a>`;

export function workHTML(w: MotionWork) {
  const i = MOTION_WORK.indexOf(w);
  const n = MOTION_WORK.length;
  const prev = MOTION_WORK[(i - 1 + n) % n];
  const next = MOTION_WORK[(i + 1) % n];
  const more = [1, 2, 3].map((k) => MOTION_WORK[(i + k) % n]);
  const svc = MOTION_SERVICES.find((s) => s.slug === w.service);
  if (!svc) throw new Error(`Unknown service for /motion/${w.slug}: ${w.service}`);

  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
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

<section class="wk-hero" aria-labelledby="wkTitle">
  <div class="wrap">
    <nav class="wk-crumbs" aria-label="Breadcrumb">
      <a href="/motion">Studio &amp; Services</a><span aria-hidden="true">/</span><a href="/motion#samples">Sample work</a>
    </nav>
    <div class="wk-hero__head">
      <div>
        <span class="eyebrow" data-rise>${CROWN} ${esc(w.kind)}</span>
        <h1 class="wk-hero__ttl" id="wkTitle" data-rise>${esc(w.title)}</h1>
      </div>
      <div class="wk-hero__side" data-rise>
        <p class="wk-hero__intro">${esc(w.intro)}</p>
        <dl class="wk-meta">
          <div><dt>Service</dt><dd><a href="/motion#${svc.slug}">${esc(svc.name)}</a></dd></div>
          <div><dt>Sample brand</dt><dd>${esc(w.brand)}</dd></div>
        </dl>
      </div>
    </div>
    <figure class="wk-shot" data-rise>
      <img src="${w.img}" alt="${esc(w.alt)}" width="1400" height="1000" loading="eager" decoding="async">
    </figure>
  </div>
</section>

<section class="sec wk-points" aria-labelledby="wkHow">
  <div class="wrap">
    <h2 class="h2" id="wkHow" data-rise>What went <span class="tint">into it</span></h2>
    <ol class="wk-list">
      ${w.points
        .map((p, k) => `<li data-rise><span class="wk-list__no">0${k + 1}</span><b>${esc(p.t)}</b><p>${esc(p.b)}</p></li>`)
        .join("\n      ")}
    </ol>
    <p class="wk-note">A concept piece by The EM Creative Studio. ${esc(w.brand)} is an illustrative brand, not a client.</p>
    <div class="wk-pager">
      <a href="/motion/${prev.slug}" rel="prev"><span>Previous</span>${esc(prev.title)}</a>
      <a href="/motion/${next.slug}" rel="next"><span>Next</span>${esc(next.title)}</a>
    </div>
  </div>
</section>

<section class="sec sec--linen" aria-labelledby="wkMore">
  <div class="wrap">
    <div class="wk-more__head">
      <h2 class="h2" id="wkMore" data-rise>More <span class="tint">samples</span></h2>
      <a class="svc-row__link" href="/motion#samples">See all twelve ${ARW}</a>
    </div>
    <div class="wk-grid">
      ${more.map(card).join("\n      ")}
    </div>
  </div>
</section>

<section class="sec cta-end" id="cta">
  <div class="wrap">
    <div class="row">
      <div>
        <span class="eyebrow" data-rise>${CROWN} Want work like this?</span>
        <h2 class="h2" data-rise>Let&rsquo;s make yours. <span class="tint">Book a call.</span></h2>
      </div>
      <div data-rise>
        <a class="btn btn--dark" href="/contact#book">
          Book a 30-minute call ${ARW}
        </a>
      </div>
    </div>
  </div>
</section>

${FOOTER_HTML}`;
}

/* The gallery of all twelve, for the "Sample work" section on /motion. */
export const SAMPLES_GRID = `<div class="wk-grid wk-grid--all">
      ${MOTION_WORK.map(card).join("\n      ")}
    </div>`;
