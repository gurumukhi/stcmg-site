(function () {
  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Dropdown menus
  var toggles = Array.prototype.slice.call(document.querySelectorAll('.sub-toggle'));
  var closeAll = function (except) {
    toggles.forEach(function (t) {
      if (t === except) return;
      t.setAttribute('aria-expanded', 'false');
      document.getElementById(t.getAttribute('aria-controls')).classList.remove('is-open');
    });
  };
  toggles.forEach(function (t) {
    var sub = document.getElementById(t.getAttribute('aria-controls'));
    t.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = t.getAttribute('aria-expanded') !== 'true';
      closeAll(t);
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
      sub.classList.toggle('is-open', open);
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.has-sub')) closeAll(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var openT = toggles.filter(function (t) { return t.getAttribute('aria-expanded') === 'true'; })[0];
      closeAll();
      if (openT) openT.focus();
    }
  });
  // On small screens, keep the current section's submenu open inside the menu panel
  if (window.matchMedia('(max-width: 960px)').matches) {
    toggles.forEach(function (t) {
      if (t.parentElement.classList.contains('is-here')) {
        t.setAttribute('aria-expanded', 'true');
        document.getElementById(t.getAttribute('aria-controls')).classList.add('is-open');
      }
    });
  }

  // Gallery lightbox
  var lb = document.getElementById('lightbox');
  if (lb && typeof lb.showModal === 'function') {
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('.lb-caption');
    Array.prototype.forEach.call(document.querySelectorAll('a.lb'), function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        lbImg.src = a.getAttribute('href');
        lbImg.alt = a.dataset.caption || '';
        lbCap.textContent = a.dataset.caption || '';
        lb.showModal();
      });
    });
    lb.querySelector('.lb-close').addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  }

  // Statements filters
  var list = document.getElementById('statement-list');
  if (list) {
    var meeting = document.getElementById('f-meeting');
    var topic = document.getElementById('f-topic');
    var search = document.getElementById('f-search');
    var count = document.getElementById('results-count');
    var empty = document.getElementById('no-results');
    var items = Array.prototype.slice.call(list.querySelectorAll('.statement'));
    var apply = function () {
      var m = meeting.value, t = topic.value, q = search.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (el) {
        var ok = (!m || el.dataset.meeting === m) &&
                 (!t || el.dataset.topics.split(' ').indexOf(t) > -1) &&
                 (!q || el.textContent.toLowerCase().indexOf(q) > -1);
        el.hidden = !ok;
        if (ok) shown++;
      });
      count.textContent = shown === 1 ? 'Showing 1 statement' : 'Showing ' + shown + ' statements';
      empty.hidden = shown !== 0;
    };
    [meeting, topic].forEach(function (el) { el.addEventListener('change', apply); });
    search.addEventListener('input', apply);
    var reset = document.getElementById('f-reset');
    if (reset) reset.addEventListener('click', function () { meeting.value = ''; topic.value = ''; search.value = ''; apply(); });
    apply();
  }

  // Prototype forms: validate and confirm without sending data
  Array.prototype.forEach.call(document.querySelectorAll('form[data-prototype]'), function (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        status.textContent = 'Please complete the required fields marked above.';
        status.classList.add('is-visible', 'is-error');
        form.reportValidity();
        return;
      }
      status.classList.remove('is-error');
      status.textContent = 'Thank you. Your message is ready to send. This preview site is not yet connected to the STC MG inbox, so nothing has been sent.';
      status.classList.add('is-visible');
      form.reset();
    });
  });
})();
