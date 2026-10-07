/* =====================================================================
   Senergy — comportamiento del sitio
   JavaScript vanilla, sin dependencias externas.
   ===================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- */
  /* 1. Cabecera con estado al hacer scroll                           */
  /* ---------------------------------------------------------------- */
  function initHeader() {
    var header = document.getElementById('site-header');
    if (!header) return;

    var ticking = false;
    function update() {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      ticking = false;
    }
    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* ---------------------------------------------------------------- */
  /* 3. Navegación móvil y submenús                                    */
  /* ---------------------------------------------------------------- */
  function initNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var nav = document.getElementById('primary-nav');
    var scrim = document.querySelector('[data-nav-scrim]');
    if (!toggle || !nav) return;

    function isOpen() {
      return nav.classList.contains('is-open');
    }

    function open() {
      nav.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Cerrar menú de navegación');
      document.body.classList.add('is-locked');
      if (scrim) scrim.hidden = false;
    }

    function close() {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú de navegación');
      document.body.classList.remove('is-locked');
      if (scrim) scrim.hidden = true;
    }

    toggle.addEventListener('click', function () {
      isOpen() ? close() : open();
    });

    if (scrim) scrim.addEventListener('click', close);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) {
        close();
        toggle.focus();
      }
    });

    // Submenús desplegables (tablet / móvil)
    document.querySelectorAll('.nav__sub-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.nav__item--sub');
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        item.classList.toggle('is-open', !expanded);
      });
    });

    // Al navegar por un enlace del menú móvil se cierra el panel
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a') && window.innerWidth < 1024) close();
    });

    // Cierra el panel si se vuelve a un viewport ancho
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && isOpen()) close();
    });
  }

  /* ---------------------------------------------------------------- */
  /* 4. Aparición al hacer scroll                                      */
  /* ---------------------------------------------------------------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------------------------------------------------------------- */
  /* 5. Contadores animados                                            */
  /* ---------------------------------------------------------------- */
  function animateCounter(el, target, duration) {
    if (reduceMotion) {
      el.textContent = String(target);
      return;
    }
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  function initCounters() {
    var counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    if (!('IntersectionObserver' in window)) {
      counters.forEach(function (el) {
        el.textContent = el.getAttribute('data-counter');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          animateCounter(el, parseInt(el.getAttribute('data-counter'), 10) || 0, 1400);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------------------------------------------------------------- */
  /* 6. Filtro del portafolio                                          */
  /* ---------------------------------------------------------------- */
  function initPortfolioFilter() {
    var bar = document.querySelector('[data-filter-bar]');
    if (!bar) return;

    var buttons = bar.querySelectorAll('[data-filter]');
    var items = document.querySelectorAll('[data-category]');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');

        buttons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });

        items.forEach(function (item) {
          var match = filter === '*' || item.getAttribute('data-category') === filter;
          item.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  /* ---------------------------------------------------------------- */
  /* 7. Formulario de contacto                                         */
  /* ---------------------------------------------------------------- */
  function initContactForm() {
    var form = document.querySelector('[data-contact-form]');
    if (!form) return;

    var status = form.querySelector('[data-form-status]');
    var whatsappBase = (form.getAttribute('data-whatsapp') || '').trim();

    function fieldOf(input) {
      return input.closest('.field');
    }

    function setError(input, message) {
      var field = fieldOf(input);
      if (!field) return;
      field.classList.toggle('is-invalid', Boolean(message));
      var slot = field.querySelector('[data-error-for="' + input.name + '"]');
      if (slot) slot.textContent = message || '';
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }

    function validateField(input) {
      var value = (input.value || '').trim();

      if (input.type === 'checkbox') {
        if (!input.checked) {
          setError(input, 'Debe aceptar el tratamiento de sus datos para continuar.');
          return false;
        }
        setError(input, '');
        return true;
      }

      if (input.required && !value) {
        setError(input, 'Este campo es obligatorio.');
        return false;
      }

      if (input.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        setError(input, 'Ingrese un correo electrónico válido.');
        return false;
      }

      if (input.type === 'tel' && value && value.replace(/[^\d]/g, '').length < 7) {
        setError(input, 'Ingrese un número de teléfono válido.');
        return false;
      }

      setError(input, '');
      return true;
    }

    var fields = Array.prototype.slice.call(
      form.querySelectorAll('input, select, textarea')
    );

    fields.forEach(function (input) {
      input.addEventListener('blur', function () {
        validateField(input);
      });
      input.addEventListener('input', function () {
        var field = fieldOf(input);
        if (field && field.classList.contains('is-invalid')) validateField(input);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var firstInvalid = null;
      fields.forEach(function (input) {
        if (!validateField(input) && !firstInvalid) firstInvalid = input;
      });

      if (firstInvalid) {
        status.textContent = 'Revise los campos marcados antes de enviar.';
        status.className = 'form-status is-error';
        firstInvalid.focus();
        return;
      }

      var data = new FormData(form);
      var lines = [
        'Consulta desde el sitio web de Senergy',
        '-----------------------------',
        'Nombre: ' + (data.get('nombre') || ''),
        'Empresa: ' + (data.get('empresa') || 'No indicada'),
        'Correo: ' + (data.get('email') || ''),
        'Teléfono: ' + (data.get('telefono') || 'No indicado'),
        'Interés: ' + (data.get('servicio') || ''),
        '-----------------------------',
        (data.get('mensaje') || '').trim(),
      ];

      var target = whatsappBase || 'https://wa.me/51915213302';
      var url = target + (target.indexOf('?') > -1 ? '&' : '?') + 'text=' + encodeURIComponent(lines.join('\n'));

      var opened = window.open(url, '_blank', 'noopener,noreferrer');

      if (opened) {
        status.innerHTML =
          '¡Gracias! Abrimos WhatsApp con su mensaje listo para enviar. <a href="' +
          url +
          '">Si no se abrió, haga clic aquí</a>.';
        status.className = 'form-status is-success';
        form.reset();
      } else {
        status.innerHTML =
          'Su navegador bloqueó la ventana. <a href="' +
          url +
          '">Continúe aquí para enviar su mensaje por WhatsApp</a>.';
        status.className = 'form-status is-error';
      }
    });
  }

  /* ---------------------------------------------------------------- */
  /* 8. Botón "volver arriba"                                          */
  /* ---------------------------------------------------------------- */
  function initBackToTop() {
    var btn = document.querySelector('[data-back-to-top]');
    if (!btn) return;

    var ticking = false;
    function update() {
      btn.classList.toggle('is-visible', window.scrollY > 700);
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });

    update();
  }

  /* ---------------------------------------------------------------- */
  /* 9. Año en curso en el pie de página                               */
  /* ---------------------------------------------------------------- */
  function initYear() {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ---------------------------------------------------------------- */
  /* 10. Desplazamiento suave para anclas internas                     */
  /* ---------------------------------------------------------------- */
  function initSmoothAnchors() {
    if (reduceMotion) return;

    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href*="#"]');
      if (!link) return;

      var raw = link.getAttribute('href');
      if (!raw || raw === '#' || raw.indexOf('http') === 0) return;
      if (link.pathname !== window.location.pathname) return;

      var id = raw.slice(raw.indexOf('#') + 1);
      if (!id) return;

      var target = document.getElementById(decodeURIComponent(id));
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', '#' + id);
    });
  }

  /* ---------------------------------------------------------------- */
  /* Arranque                                                          */
  /* ---------------------------------------------------------------- */
  function init() {
    initHeader();
    initNav();
    initReveal();
    initCounters();
    initPortfolioFilter();
    initContactForm();
    initBackToTop();
    initYear();
    initSmoothAnchors();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
