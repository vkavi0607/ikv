/**
 * KAVIYARASUVELU.IN — Contact Form Controller
 * Provides client-side validation, spam honeypot check, loading states,
 * and Formspree async submission with honest feedback when unconfigured.
 */
window.IKVContact = (function () {
  'use strict';

  var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(field, message) {
    var errorEl = document.getElementById(field.id + '-error');
    if (message) {
      field.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message;
      return false;
    }
    field.removeAttribute('aria-invalid');
    if (errorEl) errorEl.textContent = '';
    return true;
  }

  function validateField(field) {
    var value = (field.value || '').trim();
    var name = field.getAttribute('name');

    if (name === 'name') {
      if (value.length < 2) return setFieldError(field, 'Please enter your name.');
    } else if (name === 'email') {
      if (!value) return setFieldError(field, 'Please enter your email address.');
      if (!EMAIL_REGEX.test(value)) {
        return setFieldError(field, 'Please enter a valid email address.');
      }
    } else if (name === 'subject') {
      if (value.length < 3) return setFieldError(field, 'Please enter a brief subject.');
    } else if (name === 'message') {
      if (value.length < 15) {
        return setFieldError(field, 'Please share a short message (at least 15 characters).');
      }
    }

    return setFieldError(field, '');
  }

  function showStatus(statusEl, type, htmlContent) {
    if (!statusEl) return;
    statusEl.className = 'form-status is-visible form-status--' + type;
    statusEl.innerHTML = htmlContent;
  }

  function init() {
    var form = document.querySelector('[data-contact-form]');
    if (!form) return;

    var loadedAt = Date.now();

    var statusEl = form.querySelector('[data-form-status]');
    var submitBtn = form.querySelector('[data-submit-btn]');
    var submitLabel = submitBtn ? submitBtn.querySelector('[data-submit-label]') : null;
    var defaultLabel = submitLabel ? submitLabel.textContent : 'Send Message';
    var fields = ['name', 'email', 'subject', 'message']
      .map(function (id) {
        return form.querySelector('[name="' + id + '"]');
      })
      .filter(Boolean);

    fields.forEach(function (field) {
      field.addEventListener('blur', function () {
        validateField(field);
      });
      field.addEventListener('input', function () {
        if (field.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      // Clear previous status
      if (statusEl) {
        statusEl.className = 'form-status';
        statusEl.textContent = '';
      }

      // Honeypot check (bots fill hidden fields)
      var honeypot = form.querySelector('input[name="_gotcha"]');
      if (honeypot && honeypot.value.trim() !== '') {
        return;
      }

      // Lightweight timing check against instant bot submissions
      if (Date.now() - loadedAt < 2500) {
        showStatus(
          statusEl,
          'error',
          'Please take a moment to review your message before submitting.'
        );
        return;
      }

      // Validate all fields
      var firstInvalid = null;
      var allValid = true;
      fields.forEach(function (field) {
        if (!validateField(field)) {
          allValid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (!allValid) {
        if (firstInvalid) firstInvalid.focus();
        showStatus(
          statusEl,
          'error',
          'Please review the highlighted fields and try again.'
        );
        return;
      }

      var endpoint = (form.getAttribute('action') || '').trim();
      var isPlaceholderEndpoint = !endpoint || endpoint.indexOf('YOUR_FORM_ID') !== -1;

      if (isPlaceholderEndpoint) {
        var subjectVal = encodeURIComponent(form.querySelector('[name="subject"]').value.trim());
        var bodyVal = encodeURIComponent(
          'Name: ' +
            form.querySelector('[name="name"]').value.trim() +
            '\nEmail: ' +
            form.querySelector('[name="email"]').value.trim() +
            '\n\n' +
            form.querySelector('[name="message"]').value.trim()
        );
        showStatus(
          statusEl,
          'error',
          'The live Formspree endpoint is pending final setup. Please email directly via <a href="mailto:ikaviyarasuvelu@gmail.com?subject=' +
            subjectVal +
            '&body=' +
            bodyVal +
            '">ikaviyarasuvelu@gmail.com</a> (your message will be pre-filled).'
        );
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('is-loading');
      }
      if (submitLabel) submitLabel.textContent = 'Sending...';

      var payload = new FormData(form);

      fetch(endpoint, {
        method: 'POST',
        body: payload,
        headers: {
          Accept: 'application/json'
        }
      })
        .then(function (response) {
          if (response.ok) {
            form.reset();
            showStatus(
              statusEl,
              'success',
              'Thank you for reaching out. Your message has been sent successfully and Kaviyarasu will respond soon.'
            );
          } else {
            return response.json().then(
              function (data) {
                var msg =
                  data && data.errors && data.errors.length
                    ? data.errors.map(function (e) { return e.message; }).join(' ')
                    : 'Unable to send your message right now. Please try again or email <a href="mailto:ikaviyarasuvelu@gmail.com">ikaviyarasuvelu@gmail.com</a>.';
                showStatus(statusEl, 'error', msg);
              },
              function () {
                showStatus(
                  statusEl,
                  'error',
                  'Unable to send your message right now. Please email <a href="mailto:ikaviyarasuvelu@gmail.com">ikaviyarasuvelu@gmail.com</a> directly.'
                );
              }
            );
          }
        })
        .catch(function () {
          showStatus(
            statusEl,
            'error',
            'Network error while sending. Please check your connection or email <a href="mailto:ikaviyarasuvelu@gmail.com">ikaviyarasuvelu@gmail.com</a>.'
          );
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.classList.remove('is-loading');
          }
          if (submitLabel) submitLabel.textContent = defaultLabel;
        });
    });
  }

  return { init: init };
})();
