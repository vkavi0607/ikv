/**
 * KAVIYARASUVELU.IN — Navigation Controller
 * Handles sticky header state, scroll progress bar, active section ScrollSpy,
 * and accessible mobile navigation drawer.
 */
window.IKVNavigation = (function () {
  'use strict';

  function init() {
    var header = document.querySelector('[data-header]');
    var progress = document.querySelector('[data-scroll-progress]');
    var toggle = document.querySelector('[data-nav-toggle]');
    var drawer = document.querySelector('[data-mobile-drawer]');
    var navLinks = document.querySelectorAll('.desktop-nav__link[href^="#"]');
    var sections = [];

    navLinks.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var target = id ? document.getElementById(id) : null;
      if (target) {
        sections.push({ id: id, el: target, link: link });
      }
    });

    var ticking = false;

    function updateScrollUI() {
      var y = window.scrollY || window.pageYOffset || 0;

      if (header) {
        header.classList.toggle('is-scrolled', y > 16);
      }

      if (progress) {
        var docHeight = document.documentElement.scrollHeight - window.innerHeight;
        var ratio = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;
        progress.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      }

      if (sections.length) {
        var marker = y + 180;
        var currentId = sections[0].id;
        sections.forEach(function (item) {
          if (item.el.offsetTop <= marker) {
            currentId = item.id;
          }
        });
        sections.forEach(function (item) {
          item.link.classList.toggle('is-active', item.id === currentId);
        });
      }

      ticking = false;
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          window.requestAnimationFrame(updateScrollUI);
          ticking = true;
        }
      },
      { passive: true }
    );

    updateScrollUI();

    if (!toggle || !drawer) return;

    function setDrawerOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.classList.toggle('is-locked', open);
    }

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && drawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  return { init: init };
})();
