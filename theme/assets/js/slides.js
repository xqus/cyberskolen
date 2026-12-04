/* Cyberskolen slide builder. Turns a group of Ghost content elements into one slide
   and wires the interactive slide types (reveal, quiz, true/false, spot the red flags, checklist).
   Used by lesson.js. Ported from the mockups. */
window.CS = (function () {
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var arr = function (x) { return Array.prototype.slice.call(x); };

  function build(els, opts) {
    opts = opts || {};
    var slide = document.createElement('section'); slide.className = 'cs-slide';
    var txt = document.createElement('div'); txt.className = 'txt';
    var visual = els.filter(function (e) { return e.tagName === 'FIGURE' || e.classList.contains('phone') || e.classList.contains('slide-visual'); })[0];
    var notes = els.filter(function (e) { return e.classList.contains('cs-notes'); })[0];
    els.forEach(function (e) { if (e !== visual && e !== notes) txt.appendChild(e); });
    if (els.some(function (e) { return e.classList.contains('cs-statement'); })) slide.classList.add('cs-slide--statement');
    var h = els.filter(function (e) { return /^H[1-3]$/.test(e.tagName); })[0];
    if (h && /sjekkliste/i.test(h.textContent)) checklist(txt, opts.key || 'demo', opts);
    var d = null;
    if (notes) {
      d = document.createElement('details'); d.className = 'cs-notes';
      d.innerHTML = '<summary><span>Les mer</span><span class="cs-notes__hint">Forklaring</span></summary>';
      var body = document.createElement('div'); body.className = 'cs-notes__body';
      arr(notes.childNodes).forEach(function (n) { body.appendChild(n); });
      d.appendChild(body);
    }
    slide.appendChild(txt);
    if (visual) {
      if (visual.tagName === 'FIGURE' && !visual.classList.contains('piggen')) visual.classList.add('cs-slide__art');
      visual.classList.add('vis');
      slide.appendChild(visual); slide.classList.add('cs-slide--split');
    }
    if (d) slide.appendChild(d);
    wire(slide);
    return { el: slide, title: h ? h.textContent : (els[0] && els[0].textContent.slice(0, 60)) };
  }

  function checklist(txt, key, opts) {
    opts = opts || {};
    var ul = txt.querySelector('ul'); if (!ul) return;
    var k = 'cs-checklist:' + key, saved = store.get(k) || {};
    ul.className = 'cs-checklist';
    var items = arr(ul.children);
    items.forEach(function (li, n) {
      var small = li.querySelector('small'); if (small) small.remove();
      var label = document.createElement('label'); label.className = 'cs-check';
      var box = document.createElement('input'); box.type = 'checkbox'; box.id = 'chk-' + n; box.checked = !!saved[n];
      var span = document.createElement('span'); span.textContent = li.textContent.trim(); if (small) span.appendChild(small);
      label.appendChild(box); label.appendChild(span); li.textContent = ''; li.appendChild(label);
      box.addEventListener('change', function () { saved[n] = box.checked; store.set(k, saved); status(); });
    });
    var row = document.createElement('div'); row.className = 'done-row';
    row.innerHTML = '<span class="cs-speech" style="align-items:center"><img class="cs-speech__piggen" style="width:72px" alt=""><span class="chk-status" style="font-size:16px"></span></span><a class="cs-btn cs-btn--primary" data-finish>Fullfør leksjonen</a>';
    row.querySelector('img').src = opts.cheer || '';
    row.querySelector('[data-finish]').href = opts.doneHref || '/';
    txt.appendChild(row);
    function status() {
      var c = items.filter(function (_, n) { return saved[n]; }).length;
      row.querySelector('.chk-status').textContent = c === items.length ? 'Alt gjort. Sterkt jobbet!' : c + ' av ' + items.length + ' gjort. Du kan fullføre nå og komme tilbake.';
    }
    status();
  }

  function wire(root) {
    // reveal (example)
    arr(root.querySelectorAll('[data-reveal]')).forEach(function (b) {
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function () { var r = root.querySelector('#' + b.dataset.reveal); r.hidden = !r.hidden; b.setAttribute('aria-expanded', String(!r.hidden)); });
    });
    // quiz
    arr(root.querySelectorAll('.cs-quiz')).forEach(function (q) {
      var btns = arr(q.querySelectorAll('.cs-choice')), why = document.createElement('p');
      why.className = 'quiz-why'; why.hidden = true; why.setAttribute('aria-live', 'polite'); q.appendChild(why);
      btns.forEach(function (b) {
        var key = b.querySelector('.cs-choice__key'); key.dataset.k = key.textContent;
        b.addEventListener('click', function () {
          btns.forEach(function (o) { o.classList.remove('is-correct', 'is-wrong'); o.querySelector('.cs-choice__result').textContent = ''; var k = o.querySelector('.cs-choice__key'); k.textContent = k.dataset.k; });
          var ok = b.hasAttribute('data-correct');
          mark(b, ok); if (!ok) mark(q.querySelector('[data-correct]'), true);
          why.textContent = q.dataset.why; why.hidden = false;
        });
      });
      function mark(o, ok) { o.classList.add(ok ? 'is-correct' : 'is-wrong'); o.querySelector('.cs-choice__result').textContent = ok ? 'Riktig' : 'Feil'; o.querySelector('.cs-choice__key').textContent = ok ? '✓' : '×'; }
    });
    // true / false
    arr(root.querySelectorAll('.cs-tf')).forEach(function (t) {
      var why = document.createElement('p'); why.className = 'quiz-why'; why.hidden = true; why.setAttribute('aria-live', 'polite'); t.appendChild(why);
      var btns = arr(t.querySelectorAll('[data-tf]'));
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          btns.forEach(function (o) { o.classList.remove('is-correct', 'is-wrong'); o.textContent = o.dataset.tf === 'true' ? 'Sant' : 'Usant'; });
          var right = t.querySelector('[data-tf="' + t.dataset.answer + '"]');
          right.classList.add('is-correct'); right.textContent = '✓ ' + right.textContent;
          if (b !== right) { b.classList.add('is-wrong'); b.textContent = '× ' + b.textContent; }
          why.textContent = t.dataset.why; why.hidden = false;
        });
      });
    });
    // spot the red flags
    arr(root.querySelectorAll('[data-spot]')).forEach(function (mail) {
      var scope = mail.closest('.cs-slide') || root;
      var list = scope.querySelector('[data-spot-list]'), count = scope.querySelector('[data-spot-count]');
      var hots = arr(mail.querySelectorAll('.hot')), found = 0;
      hots.forEach(function (h) {
        h.addEventListener('click', function () {
          if (h.classList.contains('found')) return;
          h.classList.add('found'); found++;
          var li = document.createElement('li'); li.textContent = h.dataset.flag; list.appendChild(li);
          count.textContent = found === hots.length ? 'Alle ' + hots.length + ' funnet. Godt sett!' : found + ' av ' + hots.length + ' funnet';
          count.classList.toggle('spot-done', found === hots.length);
        });
      });
    });
  }

  function notesPref(v) { if (v === undefined) return !!store.get('cs-notes-open'); store.set('cs-notes-open', v); }
  return { build: build, wire: wire, notesPref: notesPref };
})();
