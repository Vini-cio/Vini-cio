// Portafolio de Antony Pineda: datos calculados, tema, menú, galería y animaciones.
(function () {
  'use strict';

  var root = document.documentElement;
  var today = new Date();

  // Edad a partir de la fecha de nacimiento (data-age="AAAA-MM-DD").
  document.querySelectorAll('[data-age]').forEach(function (el) {
    var p = el.getAttribute('data-age').split('-').map(Number);
    var age = today.getFullYear() - p[0];
    var beforeBirthday = today.getMonth() + 1 < p[1] || (today.getMonth() + 1 === p[1] && today.getDate() < p[2]);
    el.textContent = (beforeBirthday ? age - 1 : age) + ' años';
  });

  // Años completos desde una fecha (data-years-since="AAAA-MM").
  document.querySelectorAll('[data-years-since]').forEach(function (el) {
    var p = el.getAttribute('data-years-since').split('-').map(Number);
    var months = (today.getFullYear() - p[0]) * 12 + (today.getMonth() + 1 - (p[1] || 1));
    el.textContent = Math.floor(months / 12);
  });

  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = today.getFullYear();
  });

  // Tema claro u oscuro: guardado, o el del sistema.
  var toggle = document.querySelector('.theme-toggle');
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (toggle) toggle.setAttribute('aria-label', theme === 'dark' ? 'Usar tema claro' : 'Usar tema oscuro');
  }
  applyTheme(root.getAttribute('data-theme') || 'light');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) { /* almacenamiento no disponible */ }
    });
  }

  // Cabecera y menú móvil.
  var header = document.querySelector('.header');
  var nav = document.querySelector('.nav');
  var menu = document.querySelector('.menu-toggle');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (menu) {
    menu.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Sección activa en el menú.
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) spy.observe(target);
    });

    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          reveal.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { reveal.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('visible'); });
  }

  // Filtros de la galería.
  var filters = document.querySelectorAll('.filters button');
  var items = document.querySelectorAll('.gallery li');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      items.forEach(function (li) {
        li.hidden = f !== '*' && li.getAttribute('data-cat') !== f;
      });
    });
  });

  // Visor de imágenes.
  var box = document.querySelector('.lightbox');
  if (box && typeof box.showModal === 'function') {
    var boxImg = box.querySelector('img');
    var boxText = box.querySelector('p');
    document.querySelectorAll('.gallery button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        boxImg.src = btn.getAttribute('data-full');
        boxImg.alt = btn.getAttribute('data-title');
        boxText.textContent = btn.getAttribute('data-title');
        box.showModal();
      });
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.closest('.close')) box.close();
    });
  }
})();
