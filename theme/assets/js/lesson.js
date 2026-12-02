/* Cyberskolen lesson slideshow. Splits the Ghost post content at each divider (<hr>) into
   slides (via slides.js), wires navigation, "Les mer" and progress. Ported from the mockups. */
(function () {
  var app = document.querySelector('.lesson-app');
  var src = document.getElementById('src'), stage = document.getElementById('stage');
  if (!app || !src || !stage) return;
  var cfg = app.dataset;
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  // "Leksjon 3 av 6" from the course's lesson list (rendered by the template)
  var pos = document.querySelector('[data-lesson-pos]');
  try {
    var list = JSON.parse((document.getElementById('course-lessons') || {}).textContent || '[]');
    list = CSU.sortByOrder(list, function (l) { return l.tags; });
    var idx = list.map(function (l) { return l.slug; }).indexOf(cfg.lesson);
    if (pos && idx > -1) pos.textContent = 'Leksjon ' + (idx + 1) + ' av ' + list.length;
  } catch (e) {}

  var groups = [[]];
  Array.prototype.slice.call(src.children).forEach(function (el) {
    if (el.tagName === 'HR') groups.push([]); else groups[groups.length - 1].push(el);
  });
  groups = groups.filter(function (g) { return g.length; });
  if (!groups.length) groups = [[]];
  var cells = groups.map(function (els, i) {
    var cell = document.createElement('div'); cell.className = 'cell'; cell.id = 'slide-' + (i + 1);
    cell.setAttribute('role', 'group'); cell.setAttribute('aria-roledescription', 'lysbilde');
    var s = CS.build(els, { key: cfg.lesson, cheer: cfg.cheer, doneHref: cfg.courseUrl });
    cell.setAttribute('aria-label', (s.title || 'Lysbilde') + ', lysbilde ' + (i + 1) + ' av ' + groups.length);
    cell.appendChild(s.el); stage.appendChild(cell); return cell;
  });
  src.remove();

  function markDone() {
    var done = store.get('cs-done') || {};
    if (!done[cfg.lesson]) { done[cfg.lesson] = Date.now(); store.set('cs-done', done); }
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-finish]'), function (a) { a.addEventListener('click', markDone); });

  // "Les mer" toggle: opens every slide's notes, remembered on this device
  var nt = document.getElementById('notes-toggle');
  function setNotes(on) {
    nt.setAttribute('aria-pressed', String(on));
    Array.prototype.forEach.call(document.querySelectorAll('details.cs-notes'), function (d) { d.open = on; });
  }
  if (nt) {
    nt.addEventListener('click', function () { var on = nt.getAttribute('aria-pressed') !== 'true'; CS.notesPref(on); setNotes(on); });
    setNotes(CS.notesPref());
  }

  var dots = document.getElementById('dots'), prev = document.getElementById('prev'), next = document.getElementById('next');
  var countEl = document.getElementById('count'), bar = document.getElementById('bar'), cur = 0;
  cells.forEach(function (_, i) {
    var d = document.createElement('button'); d.type = 'button';
    var last = i === cells.length - 1 && cells.length > 1;
    d.setAttribute('aria-label', last ? 'Siste lysbilde' : 'Lysbilde ' + (i + 1));
    if (last) d.className = 'end';
    d.addEventListener('click', function () { go(i); }); dots.appendChild(d);
  });
  function go(i) { i = Math.max(0, Math.min(cells.length - 1, i)); stage.scrollTo({ left: i * stage.clientWidth }); }
  function update() {
    var i = Math.round(stage.scrollLeft / Math.max(1, stage.clientWidth));
    cur = i; countEl.textContent = (i + 1) + ' / ' + cells.length;
    var pct = Math.round((i + 1) / cells.length * 100); bar.style.width = pct + '%'; bar.parentNode.setAttribute('aria-valuenow', pct);
    Array.prototype.forEach.call(dots.children, function (d, n) {
      d.classList.toggle('done', n < i); if (n === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
    });
    prev.disabled = i === 0; next.hidden = i === cells.length - 1;
    if (i === cells.length - 1) markDone();
    // Remember the slide, so the course page can say "Lysbilde 5 av 12" and resume here
    var posMap = store.get('cs-pos') || {};
    posMap[cfg.lesson] = { i: i + 1, n: cells.length, t: Date.now() };
    store.set('cs-pos', posMap);
    if (history.replaceState) { try { history.replaceState(null, '', '#slide-' + (i + 1)); } catch (e) {} }
  }
  var t; stage.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(update, 60); }, { passive: true });
  window.addEventListener('resize', function () { stage.scrollLeft = cur * stage.clientWidth; });
  prev.addEventListener('click', function () { go(cur - 1); });
  next.addEventListener('click', function () { go(cur + 1); });
  document.addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input, textarea, summary')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
  });
  var m = /^#slide-(\d+)$/.exec(location.hash);
  if (!m && /(^|[?&])fortsett=1/.test(location.search)) {
    var saved = (store.get('cs-pos') || {})[cfg.lesson];
    if (saved && saved.i > 1 && saved.i < cells.length) m = [null, saved.i];
  }
  if (m) { stage.style.scrollBehavior = 'auto'; stage.scrollLeft = (Math.min(+m[1], cells.length) - 1) * stage.clientWidth; stage.style.scrollBehavior = ''; }
  update();
})();
