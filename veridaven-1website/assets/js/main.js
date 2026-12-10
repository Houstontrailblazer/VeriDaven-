/* VeriDaven Courier Solutions — site behaviour (no dependencies) */
(function () {
  'use strict';

  var EMAIL = 'veridavencourier@gmail.com';
  var header = document.querySelector('.site-header');
  var menuBtn = document.querySelector('.menu-toggle');
  var links = document.getElementById('nav-links');
  var toTop = document.querySelector('.to-top');

  /* ---------- Mobile menu ---------- */
  function setMenu(open) {
    links.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', function () {
    setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (links.classList.contains('open') && !header.contains(e.target)) setMenu(false);
  });

  /* ---------- Header shadow + back-to-top ---------- */
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    toTop.classList.toggle('show', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0 });
    document.getElementById('main').focus({ preventScroll: true });
  });
  document.getElementById('main').setAttribute('tabindex', '-1');

  /* ---------- Active nav link ---------- */
  if ('IntersectionObserver' in window) {
    var navMap = {};
    links.querySelectorAll('a[href^="#"]:not(.btn)').forEach(function (a) { navMap[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        Object.keys(navMap).forEach(function (id) { navMap[id].classList.remove('active'); navMap[id].removeAttribute('aria-current'); });
        var link = navMap[entry.target.id];
        if (link) { link.classList.add('active'); link.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(navMap).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });

    /* ---------- Reveal on scroll ---------- */
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); reveal.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    document.querySelectorAll('.reveal').forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      reveal.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Quote form ---------- */
  var form = document.getElementById('inquiry');
  if (!form) return;
  var status = document.getElementById('status');
  var serviceSelect = form.elements.service;
  var details = form.elements.details;
  var counter = document.getElementById('char-count');

  // "Ask about this" links preselect the service
  document.querySelectorAll('[data-service]').forEach(function (a) {
    a.addEventListener('click', function () {
      serviceSelect.value = a.getAttribute('data-service');
      setTimeout(function () { form.elements.name.focus({ preventScroll: true }); }, 450);
    });
  });

  details.addEventListener('input', function () {
    counter.textContent = details.value.length + ' / ' + details.maxLength;
  });

  var messages = {
    name: 'Please enter your name.',
    email: 'Please enter a valid email address.',
    service: 'Please choose a service.',
    confirm: 'Please confirm your inquiry contains no sensitive information.'
  };

  function validate() {
    var firstBad = null;
    Object.keys(messages).forEach(function (key) {
      var field = form.elements[key];
      var err = document.getElementById('err-' + key);
      var ok = field.type === 'checkbox' ? field.checked : field.value.trim() !== '' && field.checkValidity();
      field.setAttribute('aria-invalid', String(!ok));
      err.textContent = ok ? '' : messages[key];
      if (!ok && !firstBad) firstBad = field;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  form.addEventListener('input', function (e) {
    if (e.target.getAttribute('aria-invalid') === 'true') {
      var err = document.getElementById('err-' + e.target.name);
      var ok = e.target.type === 'checkbox' ? e.target.checked : e.target.checkValidity() && e.target.value.trim() !== '';
      if (ok) { e.target.setAttribute('aria-invalid', 'false'); if (err) err.textContent = ''; }
    }
  });

  function buildBody() {
    var d = new FormData(form);
    var v = function (k) { return (d.get(k) || '').toString().trim() || '—'; };
    return [
      'Name: ' + v('name'),
      'Organization: ' + v('company'),
      'Email: ' + v('email'),
      'Phone: ' + v('phone'),
      'Service: ' + v('service'),
      'Frequency: ' + v('frequency'),
      'Pickup: ' + v('pickup'),
      'Delivery: ' + v('delivery'),
      '',
      'Requirements:',
      v('details')
    ].join('\n');
  }

  function say(text) { status.textContent = text; status.className = 'status ok'; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) return;
    var subject = 'Courier inquiry — ' + form.elements.service.value;
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(buildBody());
    say('Your email app should open with your request filled in — review it and press send. If nothing opens, use "Copy details" and email ' + EMAIL + '.');
  });

  document.getElementById('copy-btn').addEventListener('click', function () {
    var text = buildBody();
    var done = function () { say('Inquiry copied. Paste it into an email to ' + EMAIL + '.'); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { say('Copy failed — please email ' + EMAIL + ' directly.'); }
      document.body.removeChild(ta);
    }
  });
})();
