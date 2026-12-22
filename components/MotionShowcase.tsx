"use client";

import { useEffect, useRef, useState } from "react";
import { MOTION_SERVICES } from "@/lib/motionServices";
import { MOTION_WORK } from "@/lib/motionWork";

/* "Design in Motion": the home page's scroll-driven carousel, rebuilt frame
   by frame from the reference video. SiteBody renders it straight after the
   first screen, where the editorial intro used to be (that intro now opens
   /motion). Styles: app/showcase.css.

   The stage is a sticky, full-screen 3D scene. Scrolling the tall track moves
   one timeline, measured in seconds of the reference recording (0 to T_END):

   0.0–1.4   the headline block rises into view. For the first half of the
             scene the two lines keep drifting in opposite directions: they
             meet in the centre, cross, and slide out the far sides.
   1.6–7.5   a ribbon of cards travels along a spring (a helix around an
             upright axis). It comes up from the bottom-left along the far side
             of the lower coil, swings round to the front close to the camera
             (so the cards grow large), crosses right to left, then runs along
             the far side of the next coil and out of the top-right.
   6.9–10.5  while the ribbon's tail is still leaving, the six services fly in
             one by one from the nearest edge and settle into a grid. Each
             card opens its section on /motion.

   Each frame every ribbon card (cut into slices so it bends with the coil)
   is placed on the coil a fixed step behind the one in front, tilted to the coil's slope at that point, so the strip flows
   along its own path. Cards are two-sided, with the back face turned 180° so
   it reads the right way round, because the far side of each coil shows the
   cards from behind. Scroll progress eases toward the real scroll position
   every frame, which gives the motion its soft, spring-like follow.

   Links are plain <a>, like every other link on the home page: the home
   route has its own stylesheet and scripts, so leaving it is a full load. */

/* Ribbon cards: the twelve sample pieces in lib/motionWork.ts (a site, a
   report, posts, ads, an email, print, a content plan, a maps listing). Each
   card opens its own page, /motion/<slug>. */
const CARDS = MOTION_WORK;
const GRID_COUNT = MOTION_SERVICES.length;

type Range = [number, number];

// ---- timeline (seconds of the reference video) ----
const T_END = 10.6;
const TEXT_RISE: Range = [0, 1.4];
const SUB_OUT: Range = [6.6, 7.1];
const RIBBON: Range = [1.6, 7.5];
const GRID_AT = [6.9, 7.3, 7.85, 8.25, 8.6, 8.95]; // each grid card's start
const GRID_DUR = 1.6;
// headline line centres (share of width) at these times; they cross at 3.1s
const TEXT_KEYS = [0, 1.6, 3.1, 5.35, 7.2];
const LINE1_X = [-0.14, 0.125, 0.485, 0.85, 1.3];
const LINE2_X = [1.14, 0.875, 0.515, 0.16, -0.3];

// ---- helix ----
const STEP = (24 * Math.PI) / 180; // angle between neighbouring cards on the coil
const SPAN = (CARDS.length - 1) * STEP; // head to tail
// Each card is cut into thin vertical slices, each set on the coil at its own
// angle, so the card bends with the band like a wrapped strip instead of
// sitting flat. FILL is the share of a card's step it covers; the rest is the
// gap to the next card.
const SLICES = 6;
const FILL = 0.95;
const SLICE_ANG = (STEP * FILL) / SLICES;
const SLICE_COUNT = CARDS.length * SLICES;
const TH_START = (262 * Math.PI) / 180; // head just below the bottom-left
const TH_END = (-250 * Math.PI) / 180 - SPAN; // tail just past the top-right
const TILT = 4; // axis lean in degrees; pushes the entry left and the exit right
// The coil climbs gently across the front and steeply round the back (as in
// the reference), so the big front cards stay low and level while the far
// side sweeps up to the top-right. 0 = an even spring.
const FRONT_EASE = 0.55;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t: number, [a, b]: Range) => clamp((t - a) / (b - a));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);
// critically damped spring, normalised to land exactly on 1
const SPRING_END = 1 - 8 * Math.exp(-7);
const spring = (p: number) => (1 - (1 + 7 * p) * Math.exp(-7 * p)) / SPRING_END;
const keyframes = (t: number, keys: number[], vals: number[]) => {
  if (t <= keys[0]) return vals[0];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i]) return lerp(vals[i - 1], vals[i], (t - keys[i - 1]) / (keys[i] - keys[i - 1]));
  }
  return vals[vals.length - 1];
};

type Geo = {
  W: number; H: number; R: number; k: number; c: number; d: number; yMid: number; baseCos: number;
  cols: number; rows: number; gw: number; gh: number; gap: number; gy0: number;
};

export default function MotionShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [peek, setPeek] = useState<number | null>(null);
  const [svc, setSvc] = useState<number | null>(null);
  useEffect(() => {
    if (peek === null && svc === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setPeek(null); setSvc(null); } };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
  }, [peek, svc]);
  const stageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const line1 = useRef<HTMLSpanElement>(null);
  const line2 = useRef<HTMLSpanElement>(null);
  const sub = useRef<HTMLParagraphElement>(null);
  const hint = useRef<HTMLSpanElement>(null);
  const helixRef = useRef<HTMLDivElement>(null);
  const segs = useRef<(HTMLAnchorElement | null)[]>([]);
  const tiles = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let geo: Geo | null = null;

    // sizes that only change with the viewport
    const layout = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const mobile = W < 700;

      // Coil geometry, in proportion to the frames of the reference: the camera
      // sits 1.46 radii from the axis with a wide lens, so front cards come out
      // about 5x the size of the far ones and the coil's sides fall just off
      // screen. The far side of the lower coil sits low (27% below centre),
      // the next coil's far side high (34% above), the front pass just below
      // the middle.
      const U = Math.max(W, H);
      const R = 0.6 * U;
      const p = 0.44 * U;
      const D = 1.46 * R;
      const zc = p - D;
      const sFar = p / (D + R);
      const sNear = p / (D - R);
      const yLow = (0.27 * H) / sFar;
      const yHigh = (-0.34 * H) / sFar;
      const k = (yLow - yHigh) / (2 * Math.PI); // average rise per radian
      const yMid = (yLow + yHigh) / 2;
      const c = FRONT_EASE * k;
      const d = (0.03 * H) / sNear - yMid; // drops the front pass, barely moves the far side
      const baseCos = Math.cos(Math.atan(k / R));
      const OV = 2.5; // each slice overlaps the next by this much, closing seams
      const step = (2 * R * Math.sin(SLICE_ANG / 2)) / baseCos; // image width per slice
      const sw = step + OV;
      const ch = (step * SLICES) / 1.4;
      const hs = helixRef.current?.style;
      hs?.setProperty("--dim-rad", `${Math.round(ch * 0.045)}px`);
      hs?.setProperty("--dim-step", `${step}px`);
      hs?.setProperty("--dim-ov", `${OV}px`);

      stage.style.perspective = `${p}px`;
      if (helixRef.current) helixRef.current.style.transform = `translate3d(0px, 0px, ${zc}px) rotateZ(${TILT}deg)`;
      segs.current.forEach((el) => {
        if (!el) return;
        el.style.width = `${sw}px`;
        el.style.height = `${ch}px`;
        el.style.margin = `${-ch / 2}px 0 0 ${-sw / 2}px`;
      });

      // grid, kept clear of the site nav above and the footer line below
      const cols = mobile ? 2 : 3;
      const rows = Math.ceil(GRID_COUNT / cols);
      const gap = mobile ? 10 : Math.round(Math.max(12, W * 0.011));
      const top = mobile ? 90 : 100;
      const bottom = mobile ? 150 : 120;
      const availH = H - top - bottom;
      const gw = Math.min(
        (W * (mobile ? 0.9 : 0.78) - gap * (cols - 1)) / cols,
        ((availH - gap * (rows - 1)) / rows) * 1.4,
      );
      const gh = gw / 1.4;
      tiles.current.forEach((el) => {
        if (!el) return;
        el.style.width = `${gw}px`;
        el.style.height = `${gh}px`;
        el.style.margin = `${-gh / 2}px 0 0 ${-gw / 2}px`;
      });

      geo = { W, H, R, k, c, d, yMid, baseCos, cols, rows, gw, gh, gap, gy0: (top - bottom) / 2 };
    };

    const render = (t: number) => {
      if (!geo) return;
      const { W, H, R, k, c, d, yMid, baseCos, cols, rows, gw, gh, gap, gy0 } = geo;

      // ---- headline ----
      const rise = easeOut(prog(t, TEXT_RISE));
      const ty = (1 - rise) * H * 0.6;
      if (titleRef.current) titleRef.current.style.opacity = "1";
      if (line1.current)
        line1.current.style.transform = `translate3d(${(keyframes(t, TEXT_KEYS, LINE1_X) - 0.5) * W}px, ${ty}px, 0)`;
      if (line2.current)
        line2.current.style.transform = `translate3d(${(keyframes(t, TEXT_KEYS, LINE2_X) - 0.5) * W}px, ${ty}px, 0)`;
      if (sub.current) {
        sub.current.style.transform = `translateY(${ty}px)`;
        sub.current.style.opacity = String(clamp(rise * 2 - 0.6) * (1 - prog(t, SUB_OUT)));
      }
      if (hint.current) hint.current.style.opacity = String(0.6 * (1 - prog(t, [0.4, 1.2])));

      // ---- ribbon: every card slides along the coil; the head leads ----
      const rp = prog(t, RIBBON);
      const th = lerp(TH_START, TH_END, rp);
      // visibility, not opacity: opacity would flatten the 3D scene
      if (helixRef.current) helixRef.current.style.visibility = rp > 0 && rp < 1 ? "visible" : "hidden";
      if (rp > 0 && rp < 1) {
        segs.current.forEach((el, n) => {
          if (!el) return;
          const i = Math.floor(n / SLICES); // card
          const j = n % SLICES; // slice within the card, left to right
          // angle round the coil, 0 = nearest the camera
          const ph = th + i * STEP + (j - (SLICES - 1) / 2) * SLICE_ANG;
          const y = yMid + k * ph - c * Math.sin(ph) + d * Math.cos(ph);
          const slope = Math.atan((k - c * Math.cos(ph) - d * Math.sin(ph)) / R);
          const stretch = baseCos / Math.cos(slope); // keeps neighbours touching on steep parts
          el.style.transform = `translateY(${y}px) rotateY(${ph}rad) translateZ(${R}px) rotateZ(${slope}rad) scaleX(${stretch})`;
          // Cards turning edge-on (the sides of the coil) fade out instead of
          // showing as thin slivers; the far side sits a touch quieter.
          // fade by the card's centre angle, so all its slices match and no
          // seam shows where two half-faded slices overlap
          const pc = th + i * STEP;
          const face = Math.abs(Math.cos(pc));
          const a = (0.55 + 0.45 * clamp(face / 0.35)) * (Math.cos(pc) < 0 ? 0.88 : 1);
          const o = a.toFixed(3);
          const f = el.children;
          for (let j = 0; j < f.length; j++) (f[j] as HTMLElement).style.opacity = o;
          // only slices facing the camera can be clicked
          el.style.pointerEvents = Math.cos(ph) > 0.55 ? "auto" : "none";
        });
      }

      // ---- grid: one by one from the nearest edge, settling on a spring ----
      let settled = 0;
      tiles.current.forEach((el, i) => {
        if (!el) return;
        const q = prog(t, [GRID_AT[i], GRID_AT[i] + GRID_DUR]);
        const e = spring(q);
        const col = i % cols;
        const row = Math.floor(i / cols);
        const cx = col - (cols - 1) / 2;
        const cy = row - (rows - 1) / 2;
        const dx = Math.sign(cx);
        const dy = Math.sign(cy);
        const gx = cx * (gw + gap);
        const gy = cy * (gh + gap) + gy0;
        const sx = gx + dx * W * 0.42;
        const sy = gy + dy * H * 0.62;
        const r = 1 - e;
        el.style.opacity = String(clamp(q * 8));
        el.style.transform =
          `translate3d(${lerp(sx, gx, e)}px, ${lerp(sy, gy, e)}px, 0px) ` +
          `rotateX(${dy * 10 * r}deg) rotateY(${-dx * 10 * r}deg) rotateZ(${dx * 4 * r}deg) scale(${lerp(1.08, 1, e)})`;
        // a card can be clicked or tabbed to only once it has landed
        el.style.pointerEvents = q >= 1 ? "auto" : "none";
        const tab = q >= 1 ? 0 : -1;
        if (el.tabIndex !== tab) el.tabIndex = tab;
        if (q >= 1) settled++;
      });
      stage.dataset.done = settled === GRID_COUNT ? "true" : "false";
    };

    // Scroll sets the target; the shown progress eases toward it each frame.
    let raf = 0;
    let cur = -1;
    let last = 0;
    const target = () => {
      if (reduced) return T_END;
      const scrollable = track.offsetHeight - window.innerHeight;
      return clamp(-track.getBoundingClientRect().top / Math.max(1, scrollable)) * T_END;
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const goal = target();
      if (cur < 0) cur = goal;
      cur += (goal - cur) * (1 - Math.exp(-dt * 3.2)); // lower = softer, floatier follow
      if (Math.abs(goal - cur) < 0.002) cur = goal;
      render(cur);
      raf = cur === goal ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const onResize = () => {
      layout();
      render(cur < 0 ? target() : cur);
      kick();
    };

    layout();
    cur = target();
    render(cur);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="dim" id="design-in-motion" aria-labelledby="dimTitle">
      <div className="dim__track" ref={trackRef}>
        <div className="dim__sticky">
          <div className="dim__stage" ref={stageRef} data-done="false">
            <h2 className="dim__title" id="dimTitle" ref={titleRef} aria-label="Marketing that moves" style={{ opacity: 0 }}>
              <span ref={line1} className="dim__line dim__line--1">Marketing</span>
              <span ref={line2} className="dim__line dim__line--2">that moves</span>
            </h2>
            <p ref={sub} className="dim__sub" style={{ opacity: 0 }}>
              Social · Content · Ads · Email · Print<br />One Los Angeles studio
            </p>

            <div className="dim__ribbon" aria-hidden="true">
              <div className="dim__helix" ref={helixRef} style={{ visibility: "hidden" }}>
                {Array.from({ length: SLICE_COUNT }, (_, n) => {
                  const c = CARDS[Math.floor(n / SLICES)];
                  const j = n % SLICES;
                  const at = (k: number) => ({
                    backgroundImage: `url(${c.img})`,
                    // exact pixels, so the overlap between slices repeats
                    // the same strip of image rather than shifting it
                    backgroundSize: `calc(var(--dim-step) * ${SLICES}) 100%`,
                    backgroundPosition: `calc(var(--dim-step) * ${-k} + var(--dim-ov) / 2) 0`,
                  });
                  // seen from behind the slice order flips, so the back face
                  // shows the mirror slice and rounds the opposite side
                  const edge = j === 0 ? "l" : j === SLICES - 1 ? "r" : "";
                  const back = edge === "l" ? "r" : edge === "r" ? "l" : "";
                  return (
                    <a
                      key={n}
                      href={`/motion/${c.slug}`}
                      tabIndex={-1}
                      onClick={(e) => { e.preventDefault(); setPeek(Math.floor(n / SLICES)); }}
                      ref={(el) => { segs.current[n] = el; }}
                      className="dim__seg"
                    >
                      <span className={`dim__face${edge && ` dim__face--${edge}`}`} style={at(j)} />
                      <span
                        className={`dim__face dim__face--back${back && ` dim__face--${back}`}`}
                        style={at(SLICES - 1 - j)}
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="dim__grid">
              {MOTION_SERVICES.map((s, i) => (
                <a
                  key={s.slug}
                  ref={(el) => { tiles.current[i] = el; }}
                  className="dim__tile"
                  href={`/motion#${s.slug}`}
                  tabIndex={-1}
                  onClick={(e) => { e.preventDefault(); setSvc(i); }}
                  style={{ opacity: 0 }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.tile} alt="" draggable={false} />
                  <span className="dim__label">
                    <span className="dim__no">{s.no}</span>
                    {s.card}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="dim__foot">
            <p>
              Scroll-stopping posts, ads and emails<br />that bring in real leads. Planned, made<br />and run by one team, so you don&rsquo;t have to.
            </p>
            <span className="dim__hint" ref={hint}>Scroll</span>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- plain link on purpose: the home route has its own CSS and scripts */}
            <a href="/motion" className="dim__more">Explore our services <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
      {peek !== null && (() => {
        const w = CARDS[peek];
        return (
          <div className="wkm" role="dialog" aria-modal="true" aria-labelledby="wkmTitle" onClick={() => setPeek(null)}>
            <div className="wkm__card" onClick={(e) => e.stopPropagation()}>
              <button className="wkm__x" type="button" aria-label="Close" onClick={() => setPeek(null)}>&times;</button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="wkm__img" src={w.img} alt={w.alt} />
              <div className="wkm__body">
                <span className="wkm__kind">{w.kind} · {w.brand}</span>
                <h3 className="wkm__ttl" id="wkmTitle">{w.title}</h3>
                <p className="wkm__intro">{w.intro}</p>
                <ul className="wkm__pts">
                  {w.points.slice(0, 3).map((p) => (<li key={p.t}><b>{p.t}</b> {p.b}</li>))}
                </ul>
                <div className="wkm__acts">
                  {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                  <a className="wkm__more" href={`/motion/${w.slug}`}>See full project <span aria-hidden="true">→</span></a>
                  <button className="wkm__next" type="button" onClick={() => setPeek((peek + 1) % CARDS.length)}>Next piece</button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
      {svc !== null && (() => {
        const v = MOTION_SERVICES[svc];
        const work = CARDS.map((w, k) => ({ w, k })).filter(({ w }) => w.service === v.slug);
        return (
          <div className="wkm" role="dialog" aria-modal="true" aria-labelledby="svmTitle" onClick={() => setSvc(null)}>
            <div className="wkm__card" onClick={(e) => e.stopPropagation()}>
              <button className="wkm__x" type="button" aria-label="Close" onClick={() => setSvc(null)}>&times;</button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="wkm__img" src={v.tile} alt={v.alt} />
              <div className="wkm__body">
                <span className="wkm__kind">{v.no} · {v.tag}</span>
                <h3 className="wkm__ttl" id="svmTitle">{v.name}</h3>
                <p className="wkm__intro">{v.blurb}</p>
                {work.length > 0 && (
                  <div className="wkm__work">
                    <span className="wkm__sub">Sample work</span>
                    <div className="wkm__thumbs">
                      {work.map(({ w, k }) => (
                        <button key={w.slug} type="button" className="wkm__thumb" onClick={() => { setSvc(null); setPeek(k); }}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={w.img} alt="" />
                          <span>{w.kind}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className="wkm__acts">
                  {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                  <a className="wkm__more" href={`/motion#${v.slug}`}>See this service <span aria-hidden="true">→</span></a>
                  <button className="wkm__next" type="button" onClick={() => setSvc((svc + 1) % MOTION_SERVICES.length)}>Next service</button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
