(function () {
  'use strict';

  // year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // mobile menu
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('mobilenav');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      menu.hidden = open;
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        btn.setAttribute('aria-expanded', 'false');
        menu.hidden = true;
      }
    });
  }

  // scroll reveal
  var items = document.querySelectorAll('.sec-head, .card, .work-card, .sample, .steps li, .deliver, .contact-card, .note-strip');
  if ('IntersectionObserver' in window) {
    items.forEach(function (el, i) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }

  // topbar shadow on scroll
  var bar = document.querySelector('.topbar');
  if (bar) {
    var onScroll = function () {
      bar.style.boxShadow = window.scrollY > 12 ? '0 10px 30px -18px rgba(0,0,0,.9)' : 'none';
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
})();
