/* Behaviour for /motion: reveal on scroll and the nav's scroll shadow, the
   same as /services (public/scripts/pages/services.js). */
(() => {
'use strict';

/* reveal on scroll */
const io = new IntersectionObserver((es) => {
  es.forEach(e => {
    if (!e.isIntersecting) return;
    const sibs = [...e.target.parentElement.querySelectorAll('[data-rise]')];
    e.target.style.transitionDelay = Math.min(sibs.indexOf(e.target), 4) * 70 + 'ms';
    e.target.classList.add('in');
    io.unobserve(e.target);
  });
}, {rootMargin:'0px 0px -12% 0px', threshold:.12});
document.querySelectorAll('[data-rise]').forEach(el => io.observe(el));

/* nav scroll shadow */
const shade = () => document.body.classList.toggle('scrolled', scrollY > 24);
addEventListener('scroll', shade, {passive:true});
shade();

})();
