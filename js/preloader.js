/**
 * KAVIYARASUVELU.IN — Branded Preloader Controller
 * Traces the official KV symbol outline, crossfades to the complete mark,
 * reveals the verified Tim Berners-Lee quote, and transitions smoothly
 * into the homepage. Plays once per session and respects reduced motion.
 */
window.IKVPreloader = (function () {
  'use strict';

  var STORAGE_KEY = 'ikv_preloader_seen';
  var FAILSAFE_MS = 3400;

  function revealHero() {
    document.documentElement.classList.add('hero-ready');
  }

  function hideImmediately(preloader) {
    preloader.classList.add('is-hidden');
    preloader.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    revealHero();
  }

  function init() {
    var preloader = document.querySelector('[data-preloader]');
    if (!preloader) {
      revealHero();
      return;
    }

    var prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var forceReplay =
      typeof window.location !== 'undefined' &&
      window.location.search.indexOf('preloader=1') !== -1;

    var alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch (_err) {
      alreadySeen = false;
    }

    if (prefersReduced || (alreadySeen && !forceReplay)) {
      hideImmediately(preloader);
      return;
    }

    var paths = preloader.querySelectorAll('.preloader__logo path, .preloader__logo circle');
    var bar = preloader.querySelector('[data-preloader-bar]');
    var pct = preloader.querySelector('[data-preloader-pct]');
    var skipBtn = preloader.querySelector('[data-preloader-skip]');
    var finished = false;
    var timers = [];

    function schedule(fn, delay) {
      var id = window.setTimeout(fn, delay);
      timers.push(id);
      return id;
    }

    function clearTimers() {
      timers.forEach(function (id) {
        window.clearTimeout(id);
      });
      timers = [];
    }

    function finish() {
      if (finished) return;
      finished = true;
      clearTimers();

      try {
        window.sessionStorage.setItem(STORAGE_KEY, '1');
      } catch (_err) {
        // Ignore storage errors in private contexts.
      }

      if (bar) bar.style.transform = 'scaleX(1)';
      if (pct) pct.textContent = '100%';

      preloader.classList.add('is-leaving');
      document.body.classList.remove('is-locked');
      revealHero();

      window.setTimeout(function () {
        preloader.classList.add('is-hidden');
        preloader.setAttribute('aria-hidden', 'true');
      }, 880);
    }

    try {
      document.body.classList.add('is-locked');

      // Prepare SVG stroke-dashoffset for clean line draw
      paths.forEach(function (path, index) {
        var len = 0;
        try {
          len = Math.ceil(path.getTotalLength());
        } catch (_err) {
          len = 120;
        }
        path.style.strokeDasharray = String(len);
        path.style.strokeDashoffset = String(len);
        path.style.transitionDelay = String(index * 45) + 'ms';
      });

      // Kick off draw animation on next frame
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          paths.forEach(function (path) {
            path.style.strokeDashoffset = '0';
          });
          if (bar) bar.style.transform = 'scaleX(0.32)';
          if (pct) pct.textContent = '32%';
        });
      });

      // Reveal quote & complete logo after line draw settles
      schedule(function () {
        preloader.classList.add('show-quote');
        if (bar) bar.style.transform = 'scaleX(0.72)';
        if (pct) pct.textContent = '72%';
      }, 580);

      // Complete progress and enter homepage (~1.85s total)
      schedule(function () {
        if (bar) bar.style.transform = 'scaleX(1)';
        if (pct) pct.textContent = '100%';
      }, 1500);

      schedule(finish, 1850);

      if (skipBtn) {
        skipBtn.addEventListener('click', finish);
      }

      document.addEventListener('keydown', function onEsc(event) {
        if (event.key === 'Escape' && !finished) {
          document.removeEventListener('keydown', onEsc);
          finish();
        }
      });

      // Hard failsafe so preloader can never trap visitors
      window.setTimeout(finish, FAILSAFE_MS);
    } catch (_err) {
      hideImmediately(preloader);
    }
  }

  return { init: init };
})();
