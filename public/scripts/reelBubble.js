/* Floating reel bubble (home page).
 *
 * A circle in the middle of the reel section plays a silent preview once it
 * is on screen. Clicking it opens a full-screen player: the player starts as
 * a circle exactly where the bubble sits and grows (clip-path) until it fills
 * the screen, then the film plays with sound. Close, Escape or a click on the
 * backdrop shrinks it back into the bubble. */
(function () {
  var bubble = document.getElementById('reelBubble');
  var preview = document.getElementById('reelPreview');
  var modal = document.getElementById('reelModal');
  var full = document.getElementById('reelFull');
  var close = document.getElementById('reelClose');
  if (!bubble || !modal || !full) return;

  /* start the preview only when the bubble is visible */
  if (preview && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { var p = preview.play(); if (p && p.catch) p.catch(function () {}); }
        else preview.pause();
      });
    }, { threshold: 0.25 }).observe(bubble);
  }

  var DUR = 850;
  var from = null;
  function origin() {
    var r = (from || bubble).getBoundingClientRect();
    modal.style.setProperty('--x', (r.left + r.width / 2) + 'px');
    modal.style.setProperty('--y', (r.top + r.height / 2) + 'px');
    modal.style.setProperty('--r', (r.width / 2) + 'px');
  }

  function open() {
    origin();
    modal.hidden = false;
    document.documentElement.classList.add('reel-lock');
    if (preview) preview.pause();
    /* next frame, so the closed circle is painted before it grows */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { modal.classList.add('is-open'); });
    });
    setTimeout(function () {
      try { full.currentTime = preview ? preview.currentTime : 0; } catch (e) {}
      full.muted = false;
      var p = full.play(); if (p && p.catch) p.catch(function () {});
      close.focus();
    }, DUR * 0.6);
  }

  function shut() {
    if (!modal.classList.contains('is-open')) return;
    full.pause();
    origin();
    modal.classList.remove('is-open');
    setTimeout(function () {
      modal.hidden = true;
      document.documentElement.classList.remove('reel-lock');
      if (preview) { var p = preview.play(); if (p && p.catch) p.catch(function () {}); }
      (from || bubble).focus(); from = null;
    }, DUR);
  }

  bubble.addEventListener('click', open);
  close.addEventListener('click', shut);
  modal.addEventListener('click', function (e) { if (e.target === modal) shut(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });

  /* any [data-reel-open] (e.g. the hero's reel card) opens the same player, growing from itself */
  document.querySelectorAll('[data-reel-open]').forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); from = el; open(); });
  });
})();
