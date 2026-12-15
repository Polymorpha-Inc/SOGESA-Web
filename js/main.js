/* =========================================================
   SOGESA — interacciones y animaciones (vanilla JS)
   ========================================================= */
(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.remove('no-js');
  doc.classList.add('js');

  // TODO: confirmar número de WhatsApp (provisional = teléfono fijo 2544-0999)
  var WA_NUMBER = '50425440999';

  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointerMQ = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1081px)');
  var reduced = reduceMQ.matches;

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var header = document.querySelector('.site-header');
    var progress = document.querySelector('.read-progress span');
    var toTop = document.querySelector('.to-top');
    var hero = document.querySelector('.hero');

    /* ---------- SVG: preparar trazos para "dibujado" ---------- */
    var drawables = document.querySelectorAll('.beam .draw');
    drawables.forEach(function (el, i) {
      el.setAttribute('pathLength', '1');
      el.style.setProperty('--n', i);
    });
    var iconShapes = document.querySelectorAll('.card-ic svg path, .card-ic svg line, .card-ic svg polyline, .card-ic svg polygon, .card-ic svg rect, .card-ic svg circle, .card-ic svg ellipse');
    iconShapes.forEach(function (el) {
      // sólo trazos (no rellenos) se dibujan
      var fill = el.getAttribute('fill');
      if (!fill || fill === 'none') el.setAttribute('pathLength', '1');
    });

    /* ---------- Hero: secuencia de entrada ---------- */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { if (hero) hero.classList.add('is-loaded'); });
    });

    /* ---------- Menú móvil ---------- */
    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('main-nav');
    function setMenu(open) {
      if (!toggle || !nav) return;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? toggle.dataset.labelClose : toggle.dataset.labelOpen);
      nav.classList.toggle('is-open', open);
      if (open) {
        header.classList.add('menu-open');
        var first = nav.querySelector('a');
        if (first) first.focus();
      } else {
        header.classList.remove('menu-open');
      }
    }
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        setMenu(toggle.getAttribute('aria-expanded') !== 'true');
      });
      nav.addEventListener('click', function (e) {
        if (e.target.closest('a')) setMenu(false);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
          setMenu(false);
          toggle.focus();
        }
      });
      document.addEventListener('click', function (e) {
        if (toggle.getAttribute('aria-expanded') === 'true' && !e.target.closest('.site-header')) setMenu(false);
      });
      window.matchMedia('(min-width: 1081px)').addEventListener('change', function (e) {
        if (e.matches) setMenu(false);
      });
    }

    /* ---------- Scroll: header, progreso, volver arriba, proceso, parallax ---------- */
    var steps = Array.prototype.slice.call(document.querySelectorAll('.step'));
    var stepsWrap = document.querySelector('.steps-wrap');
    var stepsFill = document.querySelector('.steps-fill');
    var bandMedia = document.querySelector('.band-media');
    var bandImg = document.querySelector('.band-img');
    var ticking = false;

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      var vh = window.innerHeight;
      var max = doc.scrollHeight - vh;

      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      if (toTop) toTop.classList.toggle('is-visible', y > vh * 0.9);

      // Proceso: la línea se llena según el avance de la sección
      if (stepsWrap && stepsFill) {
        var r = stepsWrap.getBoundingClientRect();
        var start = vh * 0.78;              // empieza cuando el bloque entra
        var end = vh * 0.38;                // termina cuando su base pasa este punto
        var p = (start - r.top) / ((r.height) + (start - end));
        p = Math.max(0, Math.min(1, p));
        if (reduced) p = 1;
        stepsFill.style.setProperty('--p', p.toFixed(4));
        var n = steps.length;
        steps.forEach(function (s, i) {
          var threshold = n > 1 ? i / (n - 1) : 0;
          s.classList.toggle('is-active', p >= threshold - 0.001 && p > 0.02 || (reduced));
        });
      }

      // Banda de portada: parallax suave
      if (bandMedia && bandImg && !reduced) {
        var br = bandMedia.getBoundingClientRect();
        if (br.bottom > 0 && br.top < vh) {
          var prog = (br.top + br.height / 2 - vh / 2) / (vh / 2 + br.height / 2); // -1..1
          bandImg.style.transform = 'translate3d(0,' + (Math.max(-1, Math.min(1, prog)) * -2.6).toFixed(2) + '%,0)';
        }
      }
      ticking = false;
    }
    function requestTick() {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }
    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick);
    onScroll();

    /* ---------- Nav activo según sección ---------- */
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-list a'));
    if ('IntersectionObserver' in window && navLinks.length) {
      var map = {};
      navLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
      var secObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var link = map[en.target.id];
          if (!link) return;
          if (en.isIntersecting) {
            navLinks.forEach(function (l) { l.removeAttribute('aria-current'); });
            link.setAttribute('aria-current', 'true');
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      Object.keys(map).forEach(function (id) {
        var s = document.getElementById(id);
        if (s) secObs.observe(s);
      });
    }

    /* ---------- Revelado al scroll (escalonado) ---------- */
    var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    // escalonar hermanos dentro del mismo contenedor
    var groups = new Map();
    reveals.forEach(function (el) {
      var parent = el.parentElement;
      if (!groups.has(parent)) groups.set(parent, []);
      groups.get(parent).push(el);
    });
    groups.forEach(function (list) {
      list.forEach(function (el, i) { el.style.setProperty('--d', Math.min(i, 6) * 0.08 + 's'); });
    });

    function markRevealed(el) {
      el.classList.add('is-in');
      if (el.classList.contains('card')) {
        setTimeout(function () { el.classList.add('revealed'); }, 1400);
      }
    }

    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach(markRevealed);
    } else {
      var revObs = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            markRevealed(en.target);
            obs.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
      reveals.forEach(function (el) { revObs.observe(el); });
    }

    /* ---------- Contadores ---------- */
    var counters = Array.prototype.slice.call(document.querySelectorAll('.count'));
    function formatNum(v, dec) { return dec ? v.toFixed(dec) : String(Math.round(v)); }
    function runCounter(el) {
      var target = parseFloat(el.dataset.target);
      var dec = parseInt(el.dataset.decimals || '0', 10);
      if (reduced) { el.textContent = formatNum(target, dec); return; }
      var dur = 1600, t0 = null;
      function step(t) {
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / dur);
        var eased = 1 - Math.pow(1 - k, 4);
        el.textContent = formatNum(target * eased, dec);
        if (k < 1) requestAnimationFrame(step);
      }
      el.textContent = formatNum(0, dec);
      requestAnimationFrame(step);
    }
    if (counters.length) {
      if (reduced || !('IntersectionObserver' in window)) {
        counters.forEach(runCounter);
      } else {
        counters.forEach(function (el) { el.textContent = formatNum(0, parseInt(el.dataset.decimals || '0', 10)); });
        var cObs = new IntersectionObserver(function (entries, obs) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { runCounter(en.target); obs.unobserve(en.target); }
          });
        }, { threshold: 0.6 });
        counters.forEach(function (el) { cObs.observe(el); });
      }
    }

    /* ---------- Hero: parallax con el mouse (desktop) ---------- */
    if (hero && !reduced) {
      var art = hero.querySelector('.hero-art-frame');
      var glow = hero.querySelector('.hero-glow');
      var mx = 0, my = 0, cx = 0, cy = 0, rafId = null;
      function loop() {
        cx += (mx - cx) * 0.08;
        cy += (my - cy) * 0.08;
        if (art) art.style.transform = 'translate3d(' + (cx * -14).toFixed(2) + 'px,' + (cy * -10).toFixed(2) + 'px,0)';
        if (glow) glow.style.translate = (cx * 30).toFixed(1) + 'px ' + (cy * 24).toFixed(1) + 'px';
        if (Math.abs(mx - cx) > 0.001 || Math.abs(my - cy) > 0.001) rafId = requestAnimationFrame(loop);
        else rafId = null;
      }
      hero.addEventListener('pointermove', function (e) {
        if (!finePointerMQ.matches) return;
        var r = hero.getBoundingClientRect();
        mx = (e.clientX - r.left) / r.width - 0.5;
        my = (e.clientY - r.top) / r.height - 0.5;
        if (!rafId) rafId = requestAnimationFrame(loop);
      });
      hero.addEventListener('pointerleave', function () {
        mx = 0; my = 0;
        if (!rafId) rafId = requestAnimationFrame(loop);
      });
    }

    /* ---------- Tarjetas: tilt 3D sutil (desktop) ---------- */
    if (!reduced) {
      document.querySelectorAll('[data-tilt]').forEach(function (card) {
        var raf = null, px = 0, py = 0;
        card.addEventListener('pointermove', function (e) {
          if (!finePointerMQ.matches) return;
          var r = card.getBoundingClientRect();
          px = (e.clientX - r.left) / r.width - 0.5;
          py = (e.clientY - r.top) / r.height - 0.5;
          if (!raf) raf = requestAnimationFrame(function () {
            card.style.setProperty('--ry', (px * 5).toFixed(2) + 'deg');
            card.style.setProperty('--rx', (py * -5).toFixed(2) + 'deg');
            raf = null;
          });
        });
        card.addEventListener('pointerleave', function () {
          card.style.setProperty('--ry', '0deg');
          card.style.setProperty('--rx', '0deg');
        });
      });
    }

    /* ---------- FAQ: sólo una abierta a la vez (sin bloquear teclado) ---------- */
    var faqs = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
    faqs.forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) faqs.forEach(function (o) { if (o !== d && o.open) o.open = false; });
      });
    });

    /* ---------- Formulario de cotización → WhatsApp ---------- */
    var form = document.getElementById('quote-form');
    if (form) {
      var msgRequired = form.dataset.msgRequired;
      var msgPhone = form.dataset.msgPhone;
      var number = form.dataset.wa || WA_NUMBER;

      function setError(field, msg) {
        var err = document.getElementById(field.id + '-err');
        if (msg) {
          field.setAttribute('aria-invalid', 'true');
          if (err) err.textContent = msg;
        } else {
          field.removeAttribute('aria-invalid');
          if (err) err.textContent = '';
        }
      }
      function validateField(field) {
        var v = (field.value || '').trim();
        if (field.required && !v) { setError(field, msgRequired); return false; }
        if (field.type === 'tel' && v) {
          var digits = v.replace(/\D/g, '');
          if (digits.length < 8 || digits.length > 15 || /[^\d\s()+\-.]/.test(v)) { setError(field, msgPhone); return false; }
        }
        setError(field, '');
        return true;
      }
      var fields = Array.prototype.slice.call(form.querySelectorAll('[required]'));
      fields.forEach(function (f) {
        f.addEventListener('blur', function () { if (f.value.trim() || f.getAttribute('aria-invalid')) validateField(f); });
        f.addEventListener('input', function () { if (f.getAttribute('aria-invalid')) validateField(f); });
        f.addEventListener('change', function () { if (f.getAttribute('aria-invalid')) validateField(f); });
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var firstInvalid = null;
        fields.forEach(function (f) {
          if (!validateField(f) && !firstInvalid) firstInvalid = f;
        });
        if (firstInvalid) { firstInvalid.focus(); return; }

        var val = function (name) { var el = form.elements[name]; return el ? el.value.trim() : ''; };
        var lines = ['Hola SOGESA, quiero cotizar:'];
        lines.push('• Producto: ' + val('producto'));
        if (val('cantidad')) lines.push('• Cantidad aproximada: ' + val('cantidad'));
        lines.push('• Nombre: ' + val('nombre'));
        lines.push('• Teléfono: ' + val('telefono'));
        if (val('empresa')) lines.push('• Empresa/obra: ' + val('empresa'));
        if (val('mensaje')) lines.push('• Detalles: ' + val('mensaje'));

        var url = 'https://wa.me/' + number + '?text=' + encodeURIComponent(lines.join('\n'));
        var win = window.open(url, '_blank');
        if (win) { try { win.opener = null; } catch (err) { /* noop */ } }
        else { window.location.href = url; }
      });
    }
  });
})();
