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
  // Piggen's spike marks "you are here"; a check marks what is done.
  var SPIKE = '<svg class="spike" viewBox="0 0 12 14" aria-hidden="true"><path d="M6 2 L10.5 12.5 H1.5 Z"/></svg>';
  var CHECK = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  function setStatus(el, complete) {
    el.hidden = false; el.innerHTML = complete ? '' : SPIKE;
    el.appendChild(document.createTextNode(complete ? 'Fullført' : 'I gang'));
  }
  function done() { try { return JSON.parse(localStorage.getItem('cs-done') || '{}') || {}; } catch (e) { return {}; } }

  // Sort any [data-sort] list by its children's data-tags
  Array.prototype.forEach.call(document.querySelectorAll('[data-sort]'), function (list) {
    sortByOrder(Array.prototype.slice.call(list.children), function (li) { return li.dataset.tags; })
      .forEach(function (li) { list.appendChild(li); });
  });

  // Course page: one lesson list from the course plan (every lesson, ready or not) and the
  // lesson posts Ghost shows. Done / in progress / next / not started / coming.
  function pos() { try { return JSON.parse(localStorage.getItem('cs-pos') || '{}') || {}; } catch (e) { return {}; } }
  function hrs(min) {
    if (!min) return '';
    if (min < 60) return min + ' min';
    return String(Math.round(min / 30) / 2).replace('.', ',') + ' t';
  }
  var course = document.querySelector('[data-course]');
  if (course) (function () {
    var list = course.querySelector('[data-lessons]');
    var d = done(), p = pos();
    var posts = {}, order = [];
    sortByOrder(Array.prototype.slice.call(list.querySelectorAll('.lrow')), function (li) { return li.dataset.tags; })
      .forEach(function (li) {
        var a = li.querySelector('a');
        posts[li.dataset.lesson] = { href: a.href, title: li.querySelector('.lrow__title').textContent, goal: li.querySelector('.lrow__goal').textContent };
        order.push(li.dataset.lesson);
      });
    var items = [];
    var plan = course.querySelector('[data-plan]');
    if (plan) {
      Array.prototype.forEach.call(plan.children, function (li) {
        var slug = li.dataset.slug, post = posts[slug];
        var b = li.querySelector('b'), g = li.querySelector('span');
        items.push({ slug: slug, title: post ? post.title : (b ? b.textContent : slug), goal: g ? g.textContent : '', minutes: +li.dataset.minutes || 0, href: post ? post.href : null });
        delete posts[slug];
      });
      plan.remove();
    }
    order.forEach(function (slug) { if (posts[slug]) items.push({ slug: slug, title: posts[slug].title, goal: posts[slug].goal, minutes: 0, href: posts[slug].href }); });
    var intro = course.querySelector('[data-course-intro]');
    if (intro && !intro.textContent.trim() && !intro.querySelector('img,figure,iframe')) intro.hidden = true;

    var ready = items.filter(function (it) { return it.href; });
    var finished = ready.filter(function (it) { return d[it.slug]; }).length;
    var current = null;
    ready.some(function (it) { if (!d[it.slug]) { current = it; return true; } });
    list.textContent = '';
    items.forEach(function (it, n) {
      var isDone = it.href && d[it.slug], isCur = it === current, at = p[it.slug];
      var inProgress = isCur && at && at.i > 1 && at.i < at.n;
      var li = document.createElement('li');
      li.className = 'lrow' + (isDone ? ' is-done' : '') + (isCur ? ' is-current' : '') + (it.href ? '' : ' is-coming');
      var box = document.createElement(it.href ? 'a' : 'div');
      box.className = 'lrow__box';
      if (it.href) { box.href = it.href + (inProgress ? '?fortsett=1' : ''); if (isCur) box.setAttribute('aria-current', 'step'); }
      var num = document.createElement('span'); num.className = 'lrow__num'; num.setAttribute('aria-hidden', 'true');
      if (isDone) num.innerHTML = CHECK; else if (isCur) num.innerHTML = SPIKE; else num.textContent = String(n + 1);
      var main = document.createElement('span'); main.className = 'lrow__main';
      var t = document.createElement('span'); t.className = 'lrow__title'; t.textContent = it.title; main.appendChild(t);
      if (it.goal) { var g = document.createElement('span'); g.className = 'lrow__goal'; g.textContent = it.goal; main.appendChild(g); }
      if (inProgress) {
        var bar = document.createElement('span'); bar.className = 'lrow__pos';
        bar.innerHTML = '<span class="cs-progress"><span class="cs-progress__bar"></span></span><span class="lrow__postext"></span>';
        bar.querySelector('.cs-progress__bar').style.width = Math.round(at.i / at.n * 100) + '%';
        bar.querySelector('.lrow__postext').textContent = 'Lysbilde ' + at.i + ' av ' + at.n;
        main.appendChild(bar);
      }
      var st = document.createElement('span'); st.className = 'lrow__state';
      var mins = it.minutes ? it.minutes + ' min' : '';
      st.textContent = isDone ? 'Ferdig' : !it.href ? 'Kommer' + (mins ? ' · ' + mins : '') : mins;
      if (isCur) {
        var go = document.createElement('span'); go.className = 'cs-btn cs-btn--primary cs-btn--md';
        go.textContent = inProgress || finished ? 'Fortsett' : 'Start';
        st.appendChild(go);
      }
      var sr = document.createElement('span'); sr.className = 'sr-only';
      sr.textContent = (course.classList.contains('lvl-workshop') ? 'Steg ' : 'Leksjon ') + (n + 1) + (isDone ? ', fullført' : !it.href ? ', kommer senere' : '') + ': ';
      box.appendChild(sr); box.appendChild(num); box.appendChild(main); box.appendChild(st);
      li.appendChild(box); list.appendChild(li);
    });
    var empty = course.querySelector('[data-lessons-empty]');
    if (empty) empty.hidden = items.length > 0;

    // Facts: lesson count and time (from the plan, else the sync's tags)
    var tags = course.dataset.tags || '';
    var count = items.length || tagNum(tags, 'lessons');
    var minutes = items.reduce(function (s, it) { return s + it.minutes; }, 0) || tagNum(tags, 'minutes');
    var facts = course.querySelector('[data-course-facts]');
    if (facts && count) {
      facts.hidden = false;
      var ws = course.classList.contains('lvl-workshop');
      facts.querySelector('[data-fact-lessons]').textContent = count + ' ' + (ws ? 'steg' : count === 1 ? 'leksjon' : 'leksjoner') + (ready.length ? '' : ' planlagt');
      var ft = facts.querySelector('[data-fact-time]');
      if (minutes) ft.textContent = 'ca. ' + hrs(minutes) + ' til sammen'; else ft.remove();
    }
    var total = items.length || ready.length;
    var resume = course.querySelector('[data-resume]');
    if (resume && finished) {
      resume.hidden = false;
      var pct = Math.round(finished / total * 100);
      resume.querySelector('[data-resume-text]').textContent = finished + ' av ' + total + (course.classList.contains('lvl-workshop') ? ' steg ferdig' : ' leksjoner ferdig');
      var rb = resume.querySelector('.cs-progress');
      rb.setAttribute('aria-valuenow', pct); rb.querySelector('.cs-progress__bar').style.width = pct + '%';
    }
    var status = course.querySelector('[data-course-status]');
    var allDone = ready.length && finished === ready.length;
    var courseDone = allDone && ready.length === total;
    if (status && finished) setStatus(status, !!courseDone);
    course.classList.toggle('is-complete', !!courseDone);
    var cta = course.querySelector('[data-start]');
    if (cta) {
      if (!ready.length) cta.parentNode.hidden = true;
      else if (current) {
        var at = p[current.slug], mid = at && at.i > 1 && at.i < at.n;
        cta.href = current.href + (mid ? '?fortsett=1' : '');
        var wsc = course.classList.contains('lvl-workshop'), nr = items.indexOf(current) + 1;
        cta.textContent = finished || mid ? 'Fortsett ' + (wsc ? 'steg ' : 'leksjon ') + nr : wsc ? 'Start workshopen' : 'Start første leksjon';
      } else { cta.href = ready[0].href; cta.textContent = course.classList.contains('lvl-workshop') ? 'Ta workshopen på nytt' : 'Ta kurset på nytt'; }
    }

    // "Neste kurs": the course after this one by level and order
    var nc = course.querySelector('[data-next-courses]');
    if (nc) {
      var lvl = function (t) { var m = /hash-level-(\d)/.exec(t || ''); return m ? +m[1] : 9; };
      var all = Array.prototype.slice.call(nc.children).sort(function (a, b) {
        return lvl(a.dataset.tags) - lvl(b.dataset.tags) || tagNum(a.dataset.tags, 'order') - tagNum(b.dataset.tags, 'order');
      });
      var me = all.map(function (a) { return a.dataset.slug; }).indexOf(course.dataset.course);
      var next = me > -1 ? all[me + 1] : null;
      all.forEach(function (a) { if (a !== next) a.remove(); });
      if (next) {
        var nt = next.dataset.tags, l = tagNum(nt, 'lessons'), mm = tagNum(nt, 'minutes');
        next.querySelector('[data-next-meta]').textContent = ['Nivå ' + lvl(nt), l ? l + ' leksjoner' : '', mm ? 'ca. ' + hrs(mm) : ''].filter(Boolean).join(' · ');
        if (/hash-coming/.test(nt)) next.querySelector('.next-course__eyebrow').textContent = 'Neste kurs · kommer';
        nc.hidden = false;
      }
    }
  })();

  // Course cards: lesson count and time from the sync's tags, progress from this browser.
  // The first course in progress gets the one primary "Fortsett" button on the page.
  function tagNum(tags, name) { var m = new RegExp('hash-' + name + '-(\\d+)').exec(tags || ''); return m ? parseInt(m[1], 10) : 0; }
  function hours(min) {
    if (min < 60) return 'ca. ' + min + ' min';
    var h = Math.round(min / 30) / 2;
    return 'ca. ' + String(h).replace('.', ',') + ' t';
  }
  var dd = done(), totalLessons = 0, active = null;
  Array.prototype.forEach.call(document.querySelectorAll('.course-card'), function (card) {
    var tags = card.dataset.tags || '', coming = /\bhash-coming\b/.test(tags);
    var lessons = tagNum(tags, 'lessons'), minutes = tagNum(tags, 'minutes');
    var workshop = card.classList.contains('lvl-workshop');
    if (!workshop && card.closest('[data-count-lessons]')) totalLessons += lessons;
    var meta = card.querySelector('[data-card-meta]');
    if (meta && lessons) {
      var noun = workshop ? ' steg' : (lessons === 1 ? ' leksjon' : ' leksjoner');
      meta.textContent = lessons + noun + (coming && !workshop ? ' planlagt' : '') + (minutes ? ' · ' + hours(minutes) : '');
    }
    var prog = card.querySelector('[data-card-lessons]');
    if (!prog || coming) return;
    var slugs = (prog.dataset.cardLessons || '').split(' ').filter(Boolean);
    var f = slugs.filter(function (s) { return dd[s]; }).length;
    if (!f) return;
    var total = Math.max(lessons, slugs.length), complete = f >= slugs.length && f >= lessons;
    prog.hidden = false;
    prog.querySelector('.cs-progress__bar').style.width = Math.round(f / total * 100) + '%';
    var noun = workshop ? ' steg' : (total === 1 ? ' leksjon' : ' leksjoner');
    prog.querySelector('.course-card__done').textContent = complete
      ? (total === 1 ? 'Fullført' : 'Alle ' + total + noun + ' ferdig')
      : f + ' av ' + total + noun;
    card.classList.toggle('is-complete', complete);
    var status = card.querySelector('[data-card-status]'), cta = card.querySelector('[data-card-cta]');
    if (status) setStatus(status, complete);
    if (cta) cta.textContent = complete ? (workshop ? 'Ta workshopen på nytt' : 'Ta kurset på nytt') : 'Fortsett';
    if (!complete && !active) { active = card; card.classList.add('is-active'); }
  });
  var tl = document.querySelector('[data-total-lessons]');
  if (tl && totalLessons) { tl.textContent = totalLessons + ' leksjoner'; tl.hidden = false; }

  return { sortByOrder: sortByOrder, done: done };
})();
