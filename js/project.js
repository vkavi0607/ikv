/**
 * KAVIYARASUVELU.IN — Case Study Page Interactions
 * Accessible lightbox preview for project imagery and screenshots.
 */
window.IKVProject = (function () {
  'use strict';

  function init() {
    var triggers = document.querySelectorAll('[data-lightbox-src]');
    var lightbox = document.querySelector('[data-lightbox]');
    if (!triggers.length || !lightbox) return;

    var img = lightbox.querySelector('[data-lightbox-img]');
    var caption = lightbox.querySelector('[data-lightbox-caption]');
    var closeBtn = lightbox.querySelector('[data-lightbox-close]');
    var lastFocused = null;

    function openLightbox(src, alt, text) {
      lastFocused = document.activeElement;
      if (img) {
        img.src = src;
        img.alt = alt || '';
      }
      if (caption) caption.textContent = text || '';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var src = trigger.getAttribute('data-lightbox-src');
        var alt = trigger.getAttribute('data-lightbox-alt') || '';
        var text = trigger.getAttribute('data-lightbox-caption') || '';
        if (src) openLightbox(src, alt, text);
      });

      trigger.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          var src = trigger.getAttribute('data-lightbox-src');
          var alt = trigger.getAttribute('data-lightbox-alt') || '';
          var text = trigger.getAttribute('data-lightbox-caption') || '';
          if (src) openLightbox(src, alt, text);
        }
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  return { init: init };
})();
