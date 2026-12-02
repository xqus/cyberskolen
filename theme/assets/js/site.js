/* Cyberskolen site helpers: lesson ordering and progress on course pages and the landing page.
   Lesson order comes from the internal tag #order-NN (Ghost slug "hash-order-NN") that the
   repo sync sets. Progress is stored only in this browser (localStorage), never sent anywhere. */
window.CSU = (function () {
  function orderOf(tags) { var m = /hash-order-(\d+)/.exec(tags || ''); return m ? parseInt(m[1], 10) : 9999; }
  function sortByOrder(items, getTags) {
    return items.map(function (x, i) { return { x: x, i: i, o: orderOf(getTags(x)) }; })
      .sort(function (a, b) { return a.o - b.o || a.i - b.i; })
      .map(function (w) { return w.x; });
  }
  function done() { try { return JSON.parse(localStorage.getItem('cs-done') || '{}') || {}; } catch (e) { return {}; } }

  // Sort any [data-sort] list by its children's data-tags
  Array.prototype.forEach.call(document.querySelectorAll('[data-sort]'), function (list) {
    sortByOrder(Array.prototype.slice.call(list.children), function (li) { return li.dataset.tags; })
      .forEach(function (li) { list.appendChild(li); });
  });

  // Course page: number lessons, mark done/current, fill progress and the CTA
  var course = document.querySelector('[data-course]');
  if (course) {
    var d = done(), items = Array.prototype.slice.call(course.querySelectorAll('.lessons > li'));
    var count = items.length, finished = 0, current = null;
    items.forEach(function (li, n) {
      var a = li.querySelector('.lesson'), num = li.querySelector('.num'), state = li.querySelector('.state');
      num.textContent = n + 1;
      if (d[a.dataset.lesson]) {
        finished++; a.classList.add('done'); num.textContent = '✓'; num.setAttribute('aria-hidden', 'true');
        state.textContent = 'Fullført';
      } else if (!current) {
        current = a; a.classList.add('current'); a.setAttribute('aria-current', 'step');
        state.textContent = finished ? 'Neste' : state.textContent;
      }
    });
    Array.prototype.forEach.call(course.querySelectorAll('[data-lesson-count]'), function (el) {
      el.textContent = count + (count === 1 ? ' leksjon' : ' leksjoner');
    });
    var resume = course.querySelector('[data-resume]');
    if (resume && count) {
      resume.hidden = false;
      var pct = Math.round(finished / count * 100);
      resume.querySelector('[data-resume-text]').textContent = finished + ' av ' + count;
      var bar = resume.querySelector('.cs-progress');
      bar.setAttribute('aria-valuenow', pct); bar.querySelector('.cs-progress__bar').style.width = pct + '%';
    }
    var cta = course.querySelector('[data-start]');
    if (cta && count) {
      var target = current || items[0].querySelector('.lesson');
      var n = items.indexOf(target.parentNode) + 1;
      cta.href = target.href;
      cta.textContent = !finished ? 'Start første leksjon →' : current ? 'Fortsett: Leksjon ' + n + ' →' : 'Ta kurset på nytt →';
    }
  }

  // Course cards: show "Fullført" progress on the landing page
  var dd = done();
  Array.prototype.forEach.call(document.querySelectorAll('[data-card-lessons]'), function (el) {
    var slugs = (el.dataset.cardLessons || '').split(' ').filter(Boolean);
    var f = slugs.filter(function (s) { return dd[s]; }).length;
    if (f) el.textContent = f + ' av ' + slugs.length + ' fullført';
  });

  return { sortByOrder: sortByOrder, done: done };
})();
