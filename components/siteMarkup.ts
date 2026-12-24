import { navLinks } from "./nav";
import { FOOTER_HTML } from "./footer";
import { TEMPLATES } from "@/lib/templates";
import { INDUSTRY_LINKS } from "@/lib/details";

// Home page marquee rows. Short names here; the pages carry the full ones.
const STRIP_SERVICES = [
  { name: "Social Media", href: "/services/social-media-management" },
  { name: "Branding", href: "/services/branding-strategy" },
  { name: "Content", href: "/services/content-creation" },
  { name: "Advertising", href: "/services/digital-advertising" },
  { name: "Email", href: "/services/email-marketing" },
  { name: "Print", href: "/services/print-digital-marketing" },
  { name: "Websites", href: "/services/website-design" },
  { name: "SEO", href: "/services/seo" },
];
const STRIP_INDUSTRIES = INDUSTRY_LINKS;

// One copy of a marquee row. The track holds two copies and slides by half
// its width; the second is hidden from screen readers and the tab order.
const marqueeSet = (links: { name: string; href: string }[], dup = false) =>
  `<div class="strip__set"${dup ? ' aria-hidden="true"' : ""}>${links
    .map((l) => `<a href="${l.href}"${dup ? ' tabindex="-1"' : ""} data-hot>${l.name.replace(/&/g, "&amp;")}</a><i aria-hidden="true"></i>`)
    .join("")}</div>`;

// Home page teaser cards for /templates, one per entry in lib/templates.ts.
const TEMPLATE_CARDS = TEMPLATES.map(
  (t, i) => `
      <a class="tplh" href="/templates/${t.slug}" data-rise data-hot style="--d:${i}">
        <div class="tplh__browser">
          <div class="tplh__chrome" aria-hidden="true"><i></i><i></i><i></i><span class="tplh__url">${t.slug}.emstudio.site</span></div>
          <div class="tplh__screen">
            <span class="tplh__peek" aria-hidden="true">Scrolling through ${t.name}&hellip;</span>
            <img src="/images/templates/${t.slug}.jpg" alt="${t.name} website template, desktop home page" loading="lazy" decoding="async">
          </div>
        </div>
        <div class="tplh__body">
          <div class="tplh__row">
            <div>
              <h3 class="tplh__name">${t.name}</h3>
              <div class="tplh__meta">
                <span class="tplh__fit">${t.fit}</span>
                <span class="tplh__swatches" aria-hidden="true">${t.palette.map((c) => `<i style="background:${c}"></i>`).join("")}</span>
              </div>
            </div>
            <span class="tplh__go" aria-label="Preview live"><svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg></span>
          </div>
        </div>
      </a>`,
).join("");

// Auto-extracted static markup from the original em-creative-studio-home_17.html.
// Rendered via dangerouslySetInnerHTML to preserve pixel-exact structure that the
// hand-tuned CSS and vanilla-JS behaviour scripts in /public/scripts depend on.
//
// Split in two around the "Design in Motion" carousel (components/
// MotionShowcase.tsx), which SiteBody renders between the halves: the top is
// the nav and the first screen, the bottom is everything from the marquee on.
// The editorial intro that used to sit between them now opens /motion.
export const SITE_BODY_TOP = `

<!-- =============================================================
     Reusable crown, lifted from the supplied logo mark
     ============================================================= -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="crown" viewBox="0 0 120 74">
    <path d="M8 68 C4 48 6 22 10 8 L24 37 L38 13 L49 33 L60 5 L71 33 L82 13 L96 37 L110 8 C114 22 116 48 112 68"
          stroke-width="6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M20 53 C36 45 66 44 88 50 C96 52 97 58 90 60 C74 66 42 66 25 61 C19 59 16 56 20 53"
          stroke-width="6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>
  </symbol>
  <symbol id="arw" viewBox="0 0 17 10">
    <path d="M0 5h15M11 1l4 4-4 4" stroke="currentColor" stroke-width="1.4" fill="none"/>
  </symbol>
</svg>

<!-- ============================== NAV ========================== -->
<header class="nav">
  <div class="nav-pill">
    <a class="brand" href="#top" data-hot><img src="/images/logo-em.svg" alt="EM Creative Studio" width="2000" height="2000"></a>
    <div class="nav-collapse">
      ${navLinks()}
    </div>
    <div class="nav-collapse">
      <a class="btn btn--dark" href="/contact" data-hot>
        Start a project <svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg>
      </a>
    </div>
  </div>
</header>

<!-- ============================== HERO ========================= -->
<!-- The hero and the shot plate share one sky. The white ground and the
     painted cloud plate used to live inside the hero, which put a hard seam
     across the page wherever the hero ended; they belong to the pair, so they
     sit on the wrapper and both sections ride on top of them. -->
<div class="atmos">
  <div class="atmos__ground"></div>
  <!-- The film is the ground the rest of the weather sits on: it is the first
       layer after the white plate, so the clouds, the fluid field and the grain
       all run over it in the order they always did.

       Currently dormant: it ships with no source and preload="none", and the
       one script that would attach data-src - heroVideo.js - is commented out
       in components/SiteBody.tsx at the studio's request, so this element
       fetches nothing and the white ground below is what shows. The element
       stays so turning the film back on is a one-line change there. -->
  <video class="atmos__film" id="atmosFilm" aria-hidden="true"
         muted loop playsinline preload="none"
         data-src="/video/em-website.mp4"></video>
  <div class="atmos__clouds" aria-hidden="true"></div>
  <div class="atmos__sky" aria-hidden="true">
    <canvas class="atmos__fluid" id="heroFluid"></canvas>
  </div>
  <!-- Dark veil over the whole atmosphere: the film, the clouds and the fluid
       field all sit under it, so the hero darkens as one thing rather than the
       film darkening against pale weather. Above these, below .hero (z-index:1),
       so the copy stays clear of it. -->
  <div class="atmos__veil" aria-hidden="true"></div>
  <div class="atmos__weave" aria-hidden="true"></div>
<div class="hv3-stage"><div class="hv3-stage__marq" aria-hidden="true"><div><span>Brands that earn their crown &middot; Social &middot; Ads &middot; Content &middot; SEO &middot; </span><span>Brands that earn their crown &middot; Social &middot; Ads &middot; Content &middot; SEO &middot; </span></div></div>
<section class="hero hero--v3" id="top">
  <!-- The crown is the hero's backdrop: one large mark, drawn on once,
       then drifting slowly. Decorative, so hidden from assistive tech. -->
  <div class="hv3__bg" aria-hidden="true"><div class="hv3__reveal"></div>
    <div class="hv3__glow"></div>
    <img class="hv3__crown" src="/images/crown.webp" alt="" width="900" height="625" fetchpriority="high">
  </div>

  <div class="hv3">
    <h1 class="hero__hl hv3__hl" data-words>Brands that earn <em class="tint">their crown.</em></h1>

    <div class="hv3__side">
      <p class="hv3__lede">Social, ads, content and SEO from one boutique LA team that knows real estate and local business.</p>
      <a class="hv3__cta" href="/contact#book" data-book data-hot>
        <span>Book a 30-min call</span>
        <i aria-hidden="true"><svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg></i>
      </a>
      <ul class="hv3__promise" aria-label="What the call includes">
        <li>Free audit</li><li>3 quick wins</li><li>No pitch deck</li>
      </ul>
      <div class="hv3__after">
        <p class="hv3__proof">Trusted by LA real estate, hospitality &amp; local brands</p>
        <a class="hv3__soft" href="#quiz">Not ready to talk? <b>Find your plan in 60s</b> <span aria-hidden="true">&rarr;</span></a>
      </div>
    </div>

    <button class="hv3__case hv3__reel" type="button" data-reel-open data-hot aria-label="Play the studio reel">
      <span class="hv3__reel-media">
        <video src="/video/em-website.mp4" poster="/images/shot-still-sm.webp" muted loop playsinline autoplay preload="metadata" aria-hidden="true"></video>
        <i class="hv3__play" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></i>
      </span>
      <b>Watch our reel</b>
      <span>One minute of what we make for our clients</span>
    </button>

    <div class="hv3__stat">
      <p><b>98%</b> of clients stay</p>
      <span>year after year, from solo agents to growing brands</span>
      <span class="hv3__faces" aria-hidden="true">
        <img src="/images/clients/andrew-liberty.webp" alt="" title="Andrew Liberty" width="80" height="80"><img src="/images/clients/kristin-neithercut.webp" alt="" title="Kristin Neithercut" width="80" height="80"><img src="/images/clients/stacey-leahy.webp" alt="" title="Stacey Leahy" width="80" height="80">
      </span>
    </div>
  </div>
</section>
</div>

<!-- ====================== HERO SHOT ======================
     Sits directly under the hero and opens out as you scroll: the plate
     starts inset with the paper showing around it, then loses its margin
     and its corners until it is full bleed, and the calls to action fade
     up over it. The stage is sticky inside a tall track, so the scroll
     distance drives the growth instead of moving the plate down the page.
     ======================================================= -->

</div><!-- /.atmos -->
`;

// Everything after the carousel.
export const SITE_BODY_BOTTOM = `
<!-- ===================== MARQUEE ===================== -->
<!-- Two quiet rows running in opposite directions: what the studio does,
     then who it does it for. Every word links to its page. -->
<section class="strip" aria-label="Services and industries">
  <div class="strip__row">
    <span class="strip__lbl">What we do</span>
    <div class="strip__view">
      <div class="strip__track">${marqueeSet(STRIP_SERVICES)}${marqueeSet(STRIP_SERVICES, true)}</div>
    </div>
  </div>
  <div class="strip__row strip__row--alt">
    <span class="strip__lbl">Who it&rsquo;s for</span>
    <div class="strip__view">
      <div class="strip__track">${marqueeSet(STRIP_INDUSTRIES)}${marqueeSet(STRIP_INDUSTRIES, true)}</div>
    </div>
  </div>
</section>

<!-- =========================== SERVICES ======================== -->
<div class="svc-stage"><section class="sec sec--linen" id="services">
  <div class="wrap svc">

    <div class="deck armed" id="deck">
      <article class="card" data-i="0">
        <img class="card__img" src="/images/motion/ig-post.webp" alt="" loading="lazy" decoding="async">
        <div class="card__top"><span class="card__no">01 / Social</span><div class="card__mark"></div></div>
        <div>
          <h3 class="card__ttl">Social Media Management</h3>
          <p class="card__body">We plan, create and post for you, then reply to comments, so your feed stays active and your following keeps growing.</p>
        </div>
      </article>
      <article class="card" data-i="1">
        <img class="card__img" src="/images/motion/brand.webp" alt="" loading="lazy" decoding="async">
        <div class="card__top"><span class="card__no">02 / Brand</span><div class="card__mark"></div></div>
        <div>
          <h3 class="card__ttl">Branding &amp; Strategy</h3>
          <p class="card__body">A clear look, voice and plan, so every post, ad and flyer feels unmistakably yours.</p>
        </div>
      </article>
      <article class="card" data-i="2">
        <img class="card__img" src="/images/motion/reels.webp" alt="" loading="lazy" decoding="async">
        <div class="card__top"><span class="card__no">03 / Content</span><div class="card__mark"></div></div>
        <div>
          <h3 class="card__ttl">Content Creation</h3>
          <p class="card__body">Reels, stories, branded graphics, listing content, and lifestyle visuals that stop the scroll.</p>
        </div>
      </article>
      <article class="card" data-i="3">
        <img class="card__img" src="/images/motion/email.webp" alt="" loading="lazy" decoding="async">
        <div class="card__top"><span class="card__no">04 / Email</span><div class="card__mark"></div></div>
        <div>
          <h3 class="card__ttl">Email Marketing</h3>
          <p class="card__body">Drip campaigns, newsletters, segmentation and automations that nurture leads into closed deals.</p>
        </div>
      </article>
      <article class="card" data-i="4">
        <img class="card__img" src="/images/motion/print.webp" alt="" loading="lazy" decoding="async">
        <div class="card__top"><span class="card__no">05 / Print</span><div class="card__mark"></div></div>
        <div>
          <h3 class="card__ttl">Print &amp; Digital Marketing</h3>
          <p class="card__body">Flyers, brochures, postcards and digital collateral that make your listings impossible to ignore.</p>
        </div>
      </article>
      <article class="card" data-i="5">
        <img class="card__img" src="/images/motion/meta-ad.webp" alt="" loading="lazy" decoding="async">
        <div class="card__top"><span class="card__no">06 / Ads</span><div class="card__mark"></div></div>
        <div>
          <h3 class="card__ttl">Digital Advertising</h3>
          <p class="card__body">Meta and Google ads aimed at the right people, tracked to real enquiries, with fresh creative every two weeks.</p>
        </div>
      </article>
    </div>

    <div>
      <span class="eyebrow" data-rise>
        <svg class="crown" viewBox="0 0 120 74"><use href="#crown"/></svg>
        What we do
      </span>
      <h2 class="h2 svc-h" data-rise>All your marketing, <em class="tint">one studio.</em></h2>
      <p class="lede" data-rise style="margin-top:18px">
        Most agencies hand you a channel. We run your whole marketing: social, content, email, ads and
        print, under one brand, so every post, campaign and listing launch says the same thing.
      </p>
      <ol class="svc-index" id="svcIndex" data-rise>
        <li aria-selected="true"><button type="button" data-go="0" data-hot><span class="n">01</span> Social Media Management <span class="bar"></span></button></li>
        <li><button type="button" data-go="1" data-hot><span class="n">02</span> Branding &amp; Strategy <span class="bar"></span></button></li>
        <li><button type="button" data-go="2" data-hot><span class="n">03</span> Content Creation <span class="bar"></span></button></li>
        <li><button type="button" data-go="3" data-hot><span class="n">04</span> Email Marketing <span class="bar"></span></button></li>
        <li><button type="button" data-go="4" data-hot><span class="n">05</span> Print &amp; Digital Marketing <span class="bar"></span></button></li>
        <li><button type="button" data-go="5" data-hot><span class="n">06</span> Digital Advertising <span class="bar"></span></button></li>
      </ol>
      <a href="/services" class="btn btn--ghost" style="margin-top:clamp(18px,2.4vh,28px);display:inline-flex" data-hot>View all services <span>&rarr;</span></a>
    </div>

  </div>
</section></div>

<!-- ============================== SHOWREEL ============================ -->
<!-- Sits between the services index and the process timeline: the reader has
     just been told what the studio does, so this is where they get to see it
     rather than read on.

     The film is the same 26 MB cut the work page uses, and it carries
     preload="none" for the same reason - the cover is a real <button>, and
     nothing is fetched until somebody asks for it. So the section costs a few
     kilobytes of markup until it is wanted, which is what lets it sit this
     high on the home page at all.

     The frame opens rather than fades. It rides the same [data-rise] observer
     as the rest of the page, so there is no second IntersectionObserver here;
     the class arrives the same way, and the stylesheet reads it differently. -->
<section class="sec reel" id="showreel">
  <div class="wrap reel__wrap">
    <span class="eyebrow">
      <svg class="crown" viewBox="0 0 120 74"><use href="#crown"/></svg>
      The reel
    </span>
    <h2 class="h2 reel__ttl">See our work in action.</h2>
    <p class="lede reel__lede">A minute of the studio at work: shoots, campaigns and launches from the past year. Tap the circle to watch, with sound.</p>

    <!-- Floating bubble: a silent preview that starts once it is on screen
         (preload="none" until then, so the 26 MB film costs nothing on load).
         Clicking grows it into a full-screen player (scripts/reelBubble.js). -->
    <button class="reel__bubble" type="button" id="reelBubble" aria-label="Play the studio reel" aria-haspopup="dialog">
      <video class="reel__preview" id="reelPreview" muted loop playsinline preload="none" poster="/images/shot-still-sm.webp" src="/video/em-website.mp4"></video>
      <svg class="reel__ring" viewBox="0 0 200 200" aria-hidden="true">
        <defs><path id="reelCircle" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"/></defs>
        <text><textPath href="#reelCircle">WATCH THE REEL &#8226; WATCH THE REEL &#8226; WATCH THE REEL &#8226; </textPath></text>
      </svg>
      <span class="reel__halo" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="reel__play" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>
    </button>
  </div>
</section>

<div class="reel-modal" id="reelModal" role="dialog" aria-modal="true" aria-label="Studio reel" hidden>
  <video class="reel-modal__video" id="reelFull" controls playsinline preload="none" poster="/images/shot-still.webp" src="/video/em-website.mp4"></video>
  <button class="reel-modal__close" type="button" id="reelClose" aria-label="Close the reel"><span></span><span></span></button>
</div>

<!-- =========================== PROCESS ========================= -->
<section class="sec process" id="process">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <span class="eyebrow" data-rise>
          <svg class="crown" viewBox="0 0 120 74"><use href="#crown"/></svg>
          How it runs
        </span>
        <h2 class="h2" data-rise>Four simple steps. No guesswork.</h2>
      </div>
      <p class="lede" data-rise>Every engagement follows the same spine, whether it is a social launch, an ad campaign or a full rebrand.</p>
    </div>

    <div class="stack">
      <article class="step">
        <div class="step__no">01</div>
        <div>
          <h3 class="step__ttl">Listen, then audit.</h3>
          <p class="step__body">We start with a real conversation about your business, your clients and your goals. Then we look at what is working today: your social, your ads, your reviews, and what your closest competitors are doing well.</p>
          <ul class="step__tags"><li>Discovery call</li><li>Marketing audit</li><li>Competitor review</li></ul>
        </div>
        <div class="step__art"><img src="/images/steps/listen.webp" alt="Five people gathered around a laptop in the studio, working through an audit together" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit;"></div>
      </article>
      <article class="step">
        <div class="step__no">02</div>
        <div>
          <h3 class="step__ttl">Set the direction.</h3>
          <p class="step__body">One clear plan, with the reasoning behind it: who we are speaking to, what we will say, which channels carry it, and how your brand should look and sound everywhere.</p>
          <ul class="step__tags"><li>Brand voice</li><li>Content plan</li><li>Channel mix</li></ul>
        </div>
        <div class="step__art"><img src="/images/steps/direction.webp" alt="A tablet showing the art direction beside a notebook, camera and printed moodboard cards" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit;"></div>
      </article>
      <article class="step">
        <div class="step__no">03</div>
        <div>
          <h3 class="step__ttl">Create and launch.</h3>
          <p class="step__body">We shoot, write, design and schedule. Posts, reels, emails, ads and print go out on a calendar you can see, all looking and sounding like one brand.</p>
          <ul class="step__tags"><li>Content shoots</li><li>Campaign launch</li><li>Publishing calendar</li></ul>
        </div>
        <div class="step__art"><img src="/images/steps/build.webp" alt="A build desk: an analytics dashboard on a laptop, a scoped-out build checklist and wireframes" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit;"></div>
      </article>
      <article class="step">
        <div class="step__no">04</div>
        <div>
          <h3 class="step__ttl">Then keep the momentum.</h3>
          <p class="step__body">Launch is only the beginning. Every month we refresh the content, fine-tune the ads and send a plain-English report: what worked, what did not, and what comes next.</p>
          <ul class="step__tags"><li>Monthly content</li><li>Ad management</li><li>Monthly report</li></ul>
        </div>
        <div class="step__art"><img src="/images/steps/measure.webp" alt="A laptop on a studio desk showing a month of rising website traffic, with visits, new users and conversions below the graph" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit;"></div>
      </article>
    </div>
  </div>
</section>



<!-- ========================== QUIZ ========================== -->
<section class="sec" id="quiz" style="padding-block:clamp(60px,9vh,110px);">
  <div class="wrap" style="text-align:center;">
    <span class="eyebrow" style="margin-bottom:14px;">Quick Assessment</span>
    <h2 class="h2" style="text-align:center;max-width:none;margin-left:auto;margin-right:auto;">Find the Right Plan for You</h2>
    <p class="lede" style="margin:12px auto 0;max-width:48ch;opacity:.6;">Answer three quick questions and we'll suggest the marketing plan that fits your business best.</p>

    <div id="quizCard" style="max-width:860px;margin:clamp(32px,5vh,56px) auto 0;background:rgba(214,198,180,.18);border-radius:var(--r-lg);padding:clamp(32px,4.5vw,56px);text-align:left;transition:opacity 200ms ease,transform 200ms ease;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span id="qLabel" style="font-size:13px;opacity:.6;">Question 1 of 3</span>
        <span id="qPct" style="font-size:13px;opacity:.6;">33%</span>
      </div>
      <div style="height:4px;border-radius:2px;background:rgba(74,68,61,.12);overflow:hidden;">
        <div id="qBar" style="height:100%;width:33.3%;background:var(--espresso);border-radius:2px;transition:width 400ms var(--ease-out);"></div>
      </div>
      <h3 id="qTitle" style="font-family:var(--display);font-weight:800;font-size:clamp(1.1rem,1.8vw,1.45rem);margin:clamp(18px,2.5vh,28px) 0 clamp(14px,2vh,22px);letter-spacing:-.02em;">What best describes your current setup?</h3>
      <div id="qOpts" class="quiz__opts"></div>
    </div>
  </div>
</section>

<!-- ============================ STATS ========================== -->
<section class="sec stats">
  <div class="stats__wrap">
    <div class="stats__top">
      <div>
        <div class="stats__eyebrow" data-rise>Seven Years, Counted</div>
        <h2 class="stats__heading" data-rise>Numbers that speak <span>for themselves.</span></h2>
      </div>
    </div>
    <div class="stats__row">
      <div class="stats__card" data-rise>
        <span class="stats__num">240<small>+</small></span>
        <span class="stats__label">Sites shipped</span>
      </div>
      <div class="stats__card" data-rise>
        <span class="stats__num">3.4<small>x</small></span>
        <span class="stats__label">Avg. traffic lift</span>
      </div>
      <div class="stats__card" data-rise>
        <span class="stats__num">10<small>+</small></span>
        <span class="stats__label">Clients</span>
      </div>
      <div class="stats__card" data-rise>
        <span class="stats__num">300<small>+</small></span>
        <span class="stats__label">Video shoots</span>
      </div>
      <div class="stats__card" data-rise>
        <span class="stats__num">98<small>%</small></span>
        <span class="stats__label">Client retention</span>
      </div>
    </div>
  </div>
</section>

<!-- ========================= TESTIMONIAL ======================= -->
<section class="quote" id="testimonials">
  <!-- background quote mark -->
  <span class="quote__bg-mark" aria-hidden="true">&ldquo;</span>

  <!-- subtle abstract lines -->
  <div class="quote__line" style="width:120px;height:1.5px;top:22%;left:8%;transform:rotate(-15deg);"></div>
  <div class="quote__line" style="width:80px;height:1.5px;top:70%;right:10%;transform:rotate(20deg);"></div>
  <div class="quote__line" style="width:60px;height:1.5px;bottom:18%;left:14%;transform:rotate(8deg);"></div>
  <div class="quote__line" style="width:100px;height:1px;top:35%;right:6%;transform:rotate(-8deg);opacity:.08;"></div>

  <!-- floating client monogram bubbles -->
  <div class="quote__floats" id="quoteFloats"></div>

  <div class="wrap">
    <span class="eyebrow" style="margin-bottom:clamp(28px,4vh,44px);">Client Testimonials</span>
    <div class="quote__inner">
      <div class="quote__icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M11 7.5a4.5 4.5 0 0 0-9 0c0 3.5 3.5 6.5 4.5 7.5h1c-1-2-1.5-3.5-1-5A4.5 4.5 0 0 0 11 7.5zm11 0a4.5 4.5 0 0 0-9 0c0 3.5 3.5 6.5 4.5 7.5h1c-1-2-1.5-3.5-1-5A4.5 4.5 0 0 0 22 7.5z"/></svg>
      </div>
      <p class="quote__text" id="quoteText"></p>
      <div class="quote__cite" id="quoteCite"></div>
      <div class="quote__dots" id="quoteDots"></div>
    </div>
  </div>
</section>


<!-- ============================ TEAM ============================= -->
<section class="sec team" id="team">
  <div class="wrap">
    <!-- featured CEO -->
    <div class="team__ceo" data-rise>
      <div class="team__ceo-left">
        <span class="team__ceo-eyebrow">Why EM Creative Studio</span>
        <h3 class="team__ceo-name">Real Designers. Real Strategy. Real <span>Results.</span></h3>
        <p class="team__ceo-bio">In a world of AI templates and generic agencies, we believe in the power of human creativity.</p>

        <div class="team__ceo-features">
          <div class="team__ceo-feat">
            <span class="team__ceo-feat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg></span>
            <div>
              <h4>Human-Led, Not AI-Driven</h4>
              <p>Every post, every design, every strategy is crafted by a real creative team who understands your market. No bots, no templates, no shortcuts.</p>
            </div>
          </div>
          <div class="team__ceo-feat">
            <span class="team__ceo-feat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></span>
            <div>
              <h4>Boutique, Not Factory</h4>
              <p>We take on a select number of clients to ensure every brand gets the attention it deserves. You are never a number in a queue.</p>
            </div>
          </div>
          <div class="team__ceo-feat">
            <span class="team__ceo-feat-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg></span>
            <div>
              <h4>Real Estate Expertise</h4>
              <p>Our founder spent 10+ years in marketing and real estate. We speak your language, understand your buyers, and know what converts.</p>
            </div>
          </div>
        </div>
      </div>
      <div class="team__ceo-right">
        <div class="team__ceo-photo">
          <img src="data:image/webp;base64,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" alt="Seda Naumenko" loading="lazy">
          <!-- floating quote card -->
          <div class="team__ceo-quote-card">
            <div class="team__ceo-quote-head">
              <img src="data:image/webp;base64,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" alt="" style="width:40px;height:40px;border-radius:50%;object-fit:cover;">
              <div>
                <strong>Seda Naumenko</strong>
                <span>Founder & Creative Director</span>
              </div>
            </div>
            <p>"Every brand we touch gets the full creative attention of our boutique team."</p>
          </div>
        </div>
      </div>
    </div>

    <div class="team__cta" data-rise>
      <a href="/about#team" class="btn btn--dark" data-hot>Meet the Team <svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg></a>
    </div>
  </div>
</section>

<!-- team modal -->
<div class="team-modal" id="teamModal">
  <div class="team-modal__bg"></div>
  <div class="team-modal__panel">
    <button class="team-modal__close" aria-label="Close">&times;</button>
    <img id="tmImg" src="" alt="">
    <div>
      <h3 class="team-modal__name" id="tmName"></h3>
      <p class="team-modal__role" id="tmRole"></p>
      <p class="team-modal__bio" id="tmBio"></p>
      <div class="team-modal__tags" id="tmTags"></div>
      <p class="team-modal__quote" id="tmQuote"></p>
    </div>
  </div>
</div>

<!-- ========================== PACKAGES ========================= -->
<section class="sec sec--linen" id="packages">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <span class="eyebrow" data-rise>
          <svg class="crown" viewBox="0 0 120 74"><use href="#crown"/></svg>
          Ways to work together
        </span>
        <h2 class="h2" data-rise>Marketing Packages</h2>
        <p class="sec-sub" data-rise>Not every brand needs the same reach.</p>
      </div>
      <p class="lede" data-rise>Monthly marketing plans, sized to how far you want to reach. Every plan includes a monthly report, so you always know what is working.</p>
    </div>

    <div class="packs" id="packs" data-rise>
      <button class="pack" type="button" aria-expanded="false" data-hot>
        <div class="pack__head">
          <h3 class="pack__name">Essentials</h3>
          <span class="pack__tag">Get found</span>
        </div>
        <p class="pack__sum">The foundation: show up when local clients search, and stay polished month after month.</p>
        <p class="pack__hint">Pricing on request</p>
        <div class="pack__reveal">
          <div class="pack__revealIn">
            <ul class="pack__list">
              <li>Local SEO and Google listings, set up and kept current</li>
              <li>Two fresh pieces of content every month</li>
              <li>A design refresh every quarter</li>
              <li>A clear monthly report on what it brought in</li>
            </ul>
            <p class="pack__best"><strong>Ideal for</strong> solo agents and small teams laying the groundwork</p>
            <a class="btn btn--paper" href="/contact">Start with Essentials <svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg></a>
          </div>
        </div>
      </button>
      <button class="pack" type="button" aria-expanded="true" data-hot>
        <div class="pack__head">
          <h3 class="pack__name">Signature</h3>
          <span class="pack__tag">Most popular</span>
        </div>
        <p class="pack__sum">Everything in Essentials, plus the ads and content that keep your name in front of buyers.</p>
        <p class="pack__hint">Pricing on request</p>
        <div class="pack__reveal">
          <div class="pack__revealIn">
            <ul class="pack__list">
              <li>Everything in Essentials</li>
              <li>Social and Google ads, fully managed</li>
              <li>A professional content shoot every month</li>
              <li>Landing pages whenever a launch needs one</li>
              <li>Your own strategist, a call away</li>
            </ul>
            <p class="pack__best"><strong>Ideal for</strong> growing teams ready to add paid reach to organic growth</p>
            <a class="btn btn--dark" href="/contact">Start with Signature <svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg></a>
          </div>
        </div>
      </button>
      <button class="pack" type="button" aria-expanded="false" data-hot>
        <div class="pack__head">
          <h3 class="pack__name">Bespoke</h3>
          <span class="pack__tag">Your full studio</span>
        </div>
        <p class="pack__sum">A complete marketing department: brand, website and campaigns, run by one dedicated team.</p>
        <p class="pack__hint">Pricing on request</p>
        <div class="pack__reveal">
          <div class="pack__revealIn">
            <ul class="pack__list">
              <li>A full rebrand and a new website</li>
              <li>Campaigns across every market you serve</li>
              <li>A dedicated studio team</li>
              <li>Weekly working sessions with you</li>
            </ul>
            <p class="pack__best"><strong>Ideal for</strong> brokerages and multi-market teams that need a partner, not a vendor</p>
            <a class="btn btn--dark" href="/contact">Let&rsquo;s talk <svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg></a>
          </div>
        </div>
      </button>
    </div>

    <div class="packs-cta" data-rise>
      <p class="packs-cta__txt">Not sure which plan is right for you? We&rsquo;ll review your marketing for free and recommend one, with no sales pitch.</p>
      <a class="btn btn--dark packs-cta__btn" href="/contact">Get a free evaluation <svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg></a>
    </div>
  </div>
</section>

<!-- ============================ SEO PLANS ====================== -->
<!-- Teaser for /services/seo. Deliberately NOT built on .pack: main.js claims
     every .pack on the page for its one-open-at-a-time accordion, so a second
     group of them would make these cards fight the retainer cards above. These
     are flat, always-open cards instead, and need no script. -->
<section class="sec" id="seo">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <span class="eyebrow" data-rise>
          <svg class="crown" viewBox="0 0 120 74"><use href="#crown"/></svg>
          Search &middot; SEO plans
        </span>
        <h2 class="h2" data-rise>SEO Packages</h2>
        <p class="sec-sub" data-rise>Be the name they find first.</p>
      </div>
      <p class="lede" data-rise>Monthly SEO plans that put you at the top when buyers and sellers search your area. These are our real estate plans; every other kind of business has its own.</p>
    </div>

    <div class="packs packs--seo" data-rise>
      <button class="pack" type="button" aria-expanded="false" data-hot>
        <div class="pack__head">
          <h3 class="pack__name">Starter</h3>
          <span class="pack__tag">Get on the map</span>
        </div>
        <p class="pack__sum">For a solo agent starting to show up in local search.</p>
        <p class="pack__hint">Pricing on request</p>
        <div class="pack__reveal">
          <div class="pack__revealIn">
            <ul class="pack__list">
              <li>Ranking for 10 local search terms</li>
              <li>Your Google Business Profile, fully set up</li>
              <li>Listed on 20 trusted directories</li>
              <li>One new blog post every month</li>
            </ul>
            <a class="btn btn--paper" href="/services/seo">See everything included <svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg></a>
          </div>
        </div>
      </button>
      <button class="pack" type="button" aria-expanded="true" data-hot>
        <div class="pack__head">
          <h3 class="pack__name">Growth</h3>
          <span class="pack__tag">Most popular</span>
        </div>
        <p class="pack__sum">For a team ready to own the neighborhoods it works in.</p>
        <p class="pack__hint">Pricing on request</p>
        <div class="pack__reveal">
          <div class="pack__revealIn">
            <ul class="pack__list">
              <li>Ranking for 25 neighborhood search terms</li>
              <li>Four Google profile posts every week</li>
              <li>40&ndash;50 directory listings and 2&ndash;3 local links a month</li>
              <li>Two to three blog posts every month</li>
            </ul>
            <a class="btn btn--dark" href="/services/seo">See everything included <svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg></a>
          </div>
        </div>
      </button>
      <button class="pack" type="button" aria-expanded="false" data-hot>
        <div class="pack__head">
          <h3 class="pack__name">Authority</h3>
          <span class="pack__tag">Lead your market</span>
        </div>
        <p class="pack__sum">For a brokerage competing across every zip code it serves.</p>
        <p class="pack__hint">Pricing on request</p>
        <div class="pack__reveal">
          <div class="pack__revealIn">
            <ul class="pack__list">
              <li>Ranking for 50+ search terms, zip code by zip code</li>
              <li>Full technical SEO and a fast, healthy website</li>
              <li>Five to six new neighborhood pages each quarter</li>
              <li>Your own dedicated account manager</li>
            </ul>
            <a class="btn btn--dark" href="/services/seo">See everything included <svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg></a>
          </div>
        </div>
      </button>
    </div>

    <div class="seo-band__foot" data-rise>
      <p>Not in real estate? We have SEO plans built for every other kind of business too.</p>
      <a class="btn btn--dark" href="/services/seo" data-hot>
        See all SEO plans <svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg>
      </a>
    </div>
  </div>
</section>

<!-- ========================== TEMPLATES ========================= -->
<!-- Teaser for /templates: the four website templates, each card opening its
     live preview. Cards come from lib/templates.ts, so a new template shows up
     here and on /templates at once. Styles: "TEMPLATES TEASER" in globals.css. -->
<section class="sec sec--linen" id="templates">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <span class="eyebrow" data-rise>
          <svg class="crown" viewBox="0 0 120 74"><use href="#crown"/></svg>
          The Website Collection
        </span>
        <h2 class="h2" data-rise>Find Your Type. Then Click.</h2>
        <p class="sec-sub" data-rise>Take our website designs for a spin and see what feels like you.</p>
      </div>
      <p class="lede" data-rise>Four full websites we have designed, built and launched, rebuilt with placeholder content. Each one can be shaped around any business, whether you are a solo professional, a boutique brand or a growing team. Click in and explore it like your customers would.</p>
    </div>

    <div class="tplh-grid">${TEMPLATE_CARDS}
    </div>

    <div class="tplh-foot" data-rise>
      <p>Every design is tailored to your brand, your pages and your business before launch.</p>
      <a class="btn btn--dark" href="/templates" data-hot>
        See all templates <svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg>
      </a>
    </div>
  </div>
</section>

<!-- ============================ CTA ============================ -->
<section class="sec cta-end" id="contact">
  <div class="wrap row">
    <div>
      <span class="eyebrow" data-rise>
        <svg class="crown" viewBox="0 0 120 74"><use href="#crown"/></svg>
        Now booking January 2027
      </span>
      <h2 class="h2" data-rise>You are supposed to be great at your business. Not at ads.</h2>
    </div>
    <div data-rise>
      <a class="btn btn--dark" href="/contact#book" data-hot>
        Book a 30-minute call <svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg>
      </a>
      <p class="cta-end__note">Free audit call &middot; three quick wins &middot; no obligation</p>
    </div>
  </div>
</section>

<a class="sticky-book" href="/contact#book" data-book data-hot aria-label="Book a free 30-minute call">
  <span>Book a free call</span>
  <i aria-hidden="true"><svg width="17" height="10" viewBox="0 0 17 10"><use href="#arw"/></svg></i>
</a>

<!-- ====================== BOOKING MODAL ======================= -->
<!-- Opened by anything carrying data-book (the matcher's result CTA). The
     iframe ships with no src so Calendly is never fetched on a page view that
     does not ask for it; booking.js fills it on first open. Everything that
     opens this is a real link to /contact#book underneath, so without JS, on
     middle-click and for crawlers the page is still the answer. -->
<div class="bookm" id="bookModal" hidden>
  <div class="bookm__scrim" data-book-close></div>
  <div class="bookm__panel" role="dialog" aria-modal="true" aria-labelledby="bookModalTitle">
    <div class="bookm__bar">
      <h2 class="bookm__ttl" id="bookModalTitle">Book a 30-minute call</h2>
      <button class="bookm__x" type="button" data-book-close aria-label="Close">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 3l10 10M13 3L3 13"/></svg>
      </button>
    </div>
    <iframe class="bookm__frame" id="bookModalFrame"
            title="Book a 30-minute call with The EM Creative Studio"
            referrerpolicy="no-referrer-when-downgrade"></iframe>
    <p class="bookm__fallback">
      Scheduler not loading?
      <a href="https://calendly.com/theemcreativestudio-info/30min" target="_blank" rel="noopener noreferrer">Open it in a new tab</a>.
    </p>
  </div>
</div>

<!-- =========================== FOOTER ========================== -->
${FOOTER_HTML}



`;
