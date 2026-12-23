/* =====================================================================
   Innova Industria — comportamiento del sitio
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
        'Consulta desde el sitio web de Innova Industria',
        '-----------------------------',
        'Nombre: ' + (data.get('nombre') || ''),
        'Empresa: ' + (data.get('empresa') || 'No indicada'),
        'Correo: ' + (data.get('email') || ''),
        'Teléfono: ' + (data.get('telefono') || 'No indicado'),
        'Interés: ' + (data.get('servicio') || ''),
        '-----------------------------',
        (data.get('mensaje') || '').trim(),
      ];

      var target = whatsappBase || 'https://wa.me/51972431214';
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
  /* ---------------------------------------------------------------- */
  /* Carruseles de tarjetas (productos y servicios)                     */
  /* ---------------------------------------------------------------- */
  function initCarousels() {
    document.querySelectorAll('[data-carousel]').forEach(function (wrap) {
      var track = wrap.querySelector('.carousel__track');
      var prev = wrap.querySelector('[data-carousel-prev]');
      var next = wrap.querySelector('[data-carousel-next]');
      if (!track) return;

      function step() {
        var card = track.querySelector('.carousel__card');
        return card ? card.getBoundingClientRect().width + 24 : track.clientWidth * 0.8;
      }

      var behavior = reduceMotion ? 'auto' : 'smooth';
      var cards = track.querySelectorAll('.carousel__card');

      // Indicador de puntos: uno por cada "página" que se puede desplazar.
      var dotsWrap = document.createElement('div');
      dotsWrap.className = 'carousel__dots';
      track.insertAdjacentElement('afterend', dotsWrap);
      var dots = [];

      function maxScroll() {
        return Math.max(0, track.scrollWidth - track.clientWidth);
      }

      function pageCount() {
        return Math.max(1, Math.round(maxScroll() / step()) + 1);
      }

      function buildDots() {
        var total = pageCount();
        if (dots.length === total) return;
        dotsWrap.innerHTML = '';
        dots = [];
        for (var i = 0; i < total; i++) {
          var dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'carousel__dot';
          dot.setAttribute('aria-label', 'Ir al grupo ' + (i + 1) + ' de ' + total);
          (function (index) {
            dot.addEventListener('click', function () {
              track.scrollTo({ left: Math.min(index * step(), maxScroll()), behavior: behavior });
            });
          })(i);
          dotsWrap.appendChild(dot);
          dots.push(dot);
        }
        dotsWrap.hidden = total < 2;
      }

      function update() {
        buildDots();
        var max = maxScroll();
        var x = track.scrollLeft;
        var active = x >= max - 4 ? dots.length - 1 : Math.round(x / step());
        dots.forEach(function (d, i) {
          d.classList.toggle('is-active', i === active);
          d.setAttribute('aria-current', i === active ? 'true' : 'false');
        });
        if (prev) prev.disabled = x <= 4;
        if (next) next.disabled = x >= max - 4;
      }

      if (prev) {
        prev.addEventListener('click', function () {
          track.scrollBy({ left: -step(), behavior: behavior });
        });
      }
      if (next) {
        next.addEventListener('click', function () {
          track.scrollBy({ left: step(), behavior: behavior });
        });
      }

      var ticking = false;
      track.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          ticking = false;
          update();
        });
      }, { passive: true });
      window.addEventListener('resize', update);
      if (cards.length) update();
    });
  }


  /* ---------------------------------------------------------------- */
  /* Carrusel de fotos del hero                                        */
  /* ---------------------------------------------------------------- */
  function initHeroSlider() {
    var wrap = document.querySelector('[data-hero-slider]');
    if (!wrap) return;
    var slides = wrap.querySelectorAll('.hero__slide');
    var hero = wrap.closest('.hero');
    var prev = hero.querySelector('[data-hero-prev]');
    var next = hero.querySelector('[data-hero-next]');
    var dotsWrap = hero.querySelector('[data-hero-dots]');
    if (slides.length < 2) {
      var controls = hero.querySelector('.hero__controls');
      if (controls) controls.hidden = true;
      return;
    }

    var current = 0;
    var timer = null;
    var DELAY = 6000;
    var dots = [];

    Array.prototype.forEach.call(slides, function (s, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'hero__dot' + (i === 0 ? ' is-active' : '');
      dot.setAttribute('aria-label', 'Ver foto ' + (i + 1) + ' de ' + slides.length);
      dot.addEventListener('click', function () {
        go(i);
        restart();
      });
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });

    function go(i) {
      var n = (i + slides.length) % slides.length;
      slides[current].classList.remove('is-active');
      dots[current].classList.remove('is-active');
      dots[current].removeAttribute('aria-current');
      current = n;
      slides[current].classList.add('is-active');
      dots[current].classList.add('is-active');
      dots[current].setAttribute('aria-current', 'true');
    }

    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }

    function start() {
      if (reduceMotion || timer) return;
      timer = window.setInterval(function () {
        go(current + 1);
      }, DELAY);
    }

    function restart() {
      stop();
      start();
    }

    prev.addEventListener('click', function () {
      go(current - 1);
      restart();
    });
    next.addEventListener('click', function () {
      go(current + 1);
      restart();
    });

    // Pausa mientras el usuario interactúa o la pestaña no está visible
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', start);
    hero.addEventListener('focusin', stop);
    hero.addEventListener('focusout', start);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else start();
    });

    // Deslizar con el dedo en móviles
    var startX = null;
    hero.addEventListener('touchstart', function (e) {
      startX = e.touches[0].clientX;
    }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) {
        go(current + (dx < 0 ? 1 : -1));
        restart();
      }
      startX = null;
    }, { passive: true });

    dots[0].setAttribute('aria-current', 'true');
    start();
  }


  /* ---------------------------------------------------------------- */
  /* Galería giratoria de modelos (vistas del equipo + video)          */
  /* ---------------------------------------------------------------- */
  function initSpinGalleries() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-spin-gallery]'), function (root) {
      var stage = root.querySelector('[data-spin-stage]');
      var slides = root.querySelectorAll('[data-spin-slide]');
      var thumbs = root.querySelectorAll('[data-spin-thumb]');
      var label = root.querySelector('[data-spin-label]');
      var count = root.querySelector('[data-spin-count]');
      var hint = root.querySelector('[data-spin-hint]');
      var current = 0;
      if (!slides.length) return;

      if (hint && window.matchMedia && window.matchMedia('(hover: none)').matches) {
        hint.lastChild.textContent = ' ' + (hint.getAttribute('data-touch') || 'Toque la foto para girar el equipo');
      }

      function pauseVideos() {
        Array.prototype.forEach.call(root.querySelectorAll('video'), function (v) {
          if (!v.paused) v.pause();
        });
      }

      function go(i, back) {
        var n = (i + slides.length) % slides.length;
        if (n === current) return;
        root.classList.toggle('is-back', !!back);
        var prev = slides[current];
        prev.classList.remove('is-active');
        prev.classList.add('is-leaving');
        window.setTimeout(function () {
          prev.classList.remove('is-leaving');
        }, 560);
        pauseVideos();
        thumbs[current].classList.remove('is-active');
        thumbs[current].removeAttribute('aria-current');
        current = n;
        slides[current].classList.add('is-active');
        thumbs[current].classList.add('is-active');
        thumbs[current].setAttribute('aria-current', 'true');
        if (label) label.textContent = slides[current].getAttribute('data-label') || '';
        if (count) count.textContent = current + 1 + ' / ' + slides.length;
        if (hint) hint.classList.add('is-hidden');
        var video = slides[current].querySelector('video');
        if (video) {
          var p = video.play();
          if (p && p.catch) p.catch(function () {});
        }
      }

      stage.addEventListener('click', function (e) {
        if (e.target.closest('[data-spin-prev]')) return go(current - 1, true);
        if (e.target.closest('[data-spin-next]')) return go(current + 1);
        if (e.target.closest('video')) return;
        go(current + 1);
      });

      Array.prototype.forEach.call(thumbs, function (t) {
        t.addEventListener('click', function () {
          var i = parseInt(t.getAttribute('data-spin-thumb'), 10);
          go(i, i < current);
        });
      });

      root.addEventListener('keydown', function (e) {
        if (e.target.closest('video')) return;
        if (e.key === 'ArrowRight') go(current + 1);
        else if (e.key === 'ArrowLeft') go(current - 1, true);
      });

      // Deslizar con el dedo
      var startX = null;
      stage.addEventListener('touchstart', function (e) {
        startX = e.touches[0].clientX;
      }, { passive: true });
      stage.addEventListener('touchend', function (e) {
        if (startX === null) return;
        var dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1), dx > 0);
        startX = null;
      }, { passive: true });
    });
  }

  function init() {
    initHeader();
    initHeroSlider();
    initSpinGalleries();
    initNav();
    initReveal();
    initCounters();
    initPortfolioFilter();
    initContactForm();
    initBackToTop();
    initYear();
    initSmoothAnchors();
    initCarousels();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
