/**
 * KAVIYARASUVELU.IN — Application Entry Point
 * Coordinates modular UI controllers cleanly with zero frameworks.
 */
(function () {
  'use strict';

  document.documentElement.classList.add('js-enabled');

  function updateCopyrightYear() {
    var yearNodes = document.querySelectorAll('[data-current-year]');
    var year = new Date().getFullYear();
    yearNodes.forEach(function (node) {
      node.textContent = String(year);
    });
  }

  function initCopyEmail() {
    var buttons = document.querySelectorAll('[data-copy-email]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var email = btn.getAttribute('data-copy-email');
        if (!email) return;

        var labelNode = btn.querySelector('[data-copy-label]') || btn;
        var originalText = labelNode.textContent;

        function showFeedback(text) {
          labelNode.textContent = text;
          window.setTimeout(function () {
            labelNode.textContent = originalText;
          }, 2200);
        }

        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(email).then(
            function () {
              showFeedback('Copied');
            },
            function () {
              fallbackCopy(email, showFeedback);
            }
          );
        } else {
          fallbackCopy(email, showFeedback);
        }
      });
    });
  }

  function fallbackCopy(text, onDone) {
    try {
      var temp = document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.left = '-9999px';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      onDone('Copied');
    } catch (_err) {
      onDone('Select email');
    }
  }

  function initPageTransitions() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    document.body.classList.add('is-page-ready');

    document.addEventListener('click', function (event) {
      var link = event.target.closest('a[data-transition]');
      if (!link) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.target && link.target !== '_self') return;

      var href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

      event.preventDefault();
      document.body.classList.add('is-exiting');
      window.setTimeout(function () {
        window.location.href = href;
      }, 210);
    });

    window.addEventListener('pageshow', function (event) {
      if (event.persisted) {
        document.body.classList.remove('is-exiting');
      }
    });
  }

  function initBackToTop() {
    var buttons = document.querySelectorAll('[data-back-to-top]');
    if (!buttons.length) return;

    var reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        event.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: reduced ? 'auto' : 'smooth'
        });
      });
    });
  }

  function initApp() {
    updateCopyrightYear();
    initCopyEmail();
    initBackToTop();
    initPageTransitions();

    var hasPreloader = document.querySelector('[data-preloader]');
    if (window.IKVPreloader && typeof window.IKVPreloader.init === 'function' && hasPreloader) {
      window.IKVPreloader.init();
    } else {
      document.documentElement.classList.add('hero-ready');
    }

    if (window.IKVNavigation && typeof window.IKVNavigation.init === 'function') {
      window.IKVNavigation.init();
    }

    if (window.IKVAnimations && typeof window.IKVAnimations.init === 'function') {
      window.IKVAnimations.init();
    }

    if (window.IKVContact && typeof window.IKVContact.init === 'function') {
      window.IKVContact.init();
    }

    if (window.IKVProject && typeof window.IKVProject.init === 'function') {
      window.IKVProject.init();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
