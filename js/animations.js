/**
 * KAVIYARASUVELU.IN — Scroll & Counter Animations
 * Uses IntersectionObserver for smooth, low-cost editorial reveals.
 */
window.IKVAnimations = (function () {
  'use strict';

  function animateCounter(el) {
    var target = Number(el.getAttribute('data-count-to'));
    var suffix = el.getAttribute('data-count-suffix') || '';
    if (!Number.isFinite(target)) return;

    var duration = 1100;
    var start = null;

    function step(timestamp) {
      if (start === null) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.round(eased * target);
      el.textContent = value.toLocaleString('en-IN') + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString('en-IN') + suffix;
      }
    }

    window.requestAnimationFrame(step);
  }

  function init() {
    var revealNodes = document.querySelectorAll('[data-reveal]');
    var counterNodes = document.querySelectorAll('[data-count-to]');
    var reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      revealNodes.forEach(function (node) {
        node.classList.add('is-visible');
      });
      counterNodes.forEach(function (node) {
        var target = Number(node.getAttribute('data-count-to'));
        var suffix = node.getAttribute('data-count-suffix') || '';
        if (Number.isFinite(target)) {
          node.textContent = target.toLocaleString('en-IN') + suffix;
        }
      });
      return;
    }

    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var target = entry.target;
            target.classList.add('is-visible');
            observer.unobserve(target);
            // Release compositor hint after reveal settles
            window.setTimeout(function () {
              target.style.willChange = 'auto';
            }, 1100);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -32px 0px'
      }
    );

    revealNodes.forEach(function (node) {
      var delay = node.getAttribute('data-reveal-delay');
      if (delay) {
        node.style.setProperty('--reveal-delay', delay + 'ms');
      }
      revealObserver.observe(node);
    });

    // Safety fallback: ensure elements already in/above viewport never remain hidden
    window.setTimeout(function () {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      revealNodes.forEach(function (node) {
        if (node.classList.contains('is-visible')) return;
        var rect = node.getBoundingClientRect();
        if (rect.top < vh + 40) {
          node.classList.add('is-visible');
        }
      });
    }, 2400);

    var counterObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );

    counterNodes.forEach(function (node) {
      counterObserver.observe(node);
    });
  }

  return { init: init };
})();
