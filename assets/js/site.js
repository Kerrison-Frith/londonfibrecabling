(function () {
  // Mobile menu
  var menuBtn = document.querySelector('.menu-btn');
  var panel = document.getElementById('mobile-panel');
  if (menuBtn && panel) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      menuBtn.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      panel.classList.toggle('open', !open);
    });
  }

  // Services dropdown (click, hover and keyboard)
  document.querySelectorAll('.has-menu').forEach(function (item) {
    var btn = item.querySelector('.nav-toggle');
    var timer;
    function set(open) {
      item.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    }
    btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
    item.addEventListener('mouseenter', function () { clearTimeout(timer); set(true); });
    item.addEventListener('mouseleave', function () { timer = setTimeout(function () { set(false); }, 150); });
    item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) set(false); });
    item.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); btn.focus(); } });
  });

  // Prefill contact form from the quick quote form (?service=&postcode=)
  var form = document.getElementById('contact-form');
  if (form) {
    var params = new URLSearchParams(window.location.search);
    var service = params.get('service');
    var postcode = params.get('postcode');
    var sel = form.querySelector('#service');
    if (service && sel) {
      Array.prototype.forEach.call(sel.options, function (o) { if (o.value === service) sel.value = service; });
    }
    var pc = form.querySelector('#postcode');
    if (postcode && pc) pc.value = postcode.slice(0, 12);

    // Submit with fetch so the visitor stays on the page; falls back to a normal POST without JS
    var status = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      if (!window.fetch || !form.checkValidity()) return;
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending…';
      status.className = 'form-status';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('bad status');
          form.reset();
          status.textContent = 'Thanks, your enquiry has been sent. We will be in touch soon. For anything urgent, call 0203 897 8225.';
          status.className = 'form-status ok';
        })
        .catch(function () {
          status.textContent = 'Sorry, your message did not send. Please try again, or call us on 0203 897 8225.';
          status.className = 'form-status err';
        })
        .finally(function () {
          btn.disabled = false;
          btn.textContent = label;
          status.focus();
        });
    });
  }

  // Mobile call bar: show once the page's own call/quote buttons have scrolled away
  var bar = document.querySelector('.call-bar');
  var lead = document.querySelector('.hero-actions');
  if (bar) {
    if (lead && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        bar.classList.toggle('show', !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0);
      }).observe(lead);
    } else {
      bar.classList.add('show');
    }
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
