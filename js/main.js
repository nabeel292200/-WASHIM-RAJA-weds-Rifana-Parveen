/* Digital wedding invitation — behaviour.
   All content comes from js/config.js (window.WEDDING). */
(function () {
  'use strict';

  var W = window.WEDDING || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- date helpers (read the wall-clock values written in config,
     so the venue's local date/time is shown to every guest) ---------- */
  function parts(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(iso || '');
    if (!m) return null;
    var y = +m[1], mo = +m[2] - 1, d = +m[3];
    return { y: y, m: mo, d: d, h: m[4] == null ? null : +m[4], min: m[5] == null ? 0 : +m[5],
             dow: new Date(Date.UTC(y, mo, d)).getUTCDay() };
  }
  function fmtTime(p) {
    if (!p || p.h == null) return '';
    var h = p.h % 12 || 12;
    return h + ':' + String(p.min).padStart(2, '0') + ' ' + (p.h < 12 ? 'AM' : 'PM');
  }
  function fmtLongDate(p) { return DAYS[p.dow] + ', ' + p.d + ' ' + MONTHS[p.m] + ' ' + p.y; }
  function pad2(n) { return String(n).padStart(2, '0'); }

  var main = parts(W.date);
  var target = Date.parse(W.date);

  /* ---------- host side: whose family is inviting decides the name order ---------- */
  var bride = W.bride || {}, groom = W.groom || {};
  var groomSide = W.hostSide !== 'bride';
  function person(p, isGroom) {
    return { name: p.name || '', parents: p.parents || '',
             relation: p.parents ? (isGroom ? 'S/o ' : 'D/o ') + p.parents : '' };
  }
  W.first = groomSide ? person(groom, true) : person(bride, false);
  W.second = groomSide ? person(bride, false) : person(groom, true);

  /* ---------- fill text ---------- */
  var computed = {
    dateLong: main ? main.d + ' · ' + MONTHS[main.m] + ' · ' + main.y : '',
    monthName: main ? MONTHS[main.m] : '',
    year: main ? String(main.y) : ''
  };
  function lookup(path) {
    if (path in computed) return computed[path];
    return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, W);
  }
  $$('[data-c]').forEach(function (el) {
    var v = lookup(el.getAttribute('data-c'));
    if (v == null || v === '') { el.hidden = true; return; }
    el.textContent = v;
  });
  // elements that only make sense when all the named fields are filled in
  $$('[data-needs]').forEach(function (el) {
    var ok = el.getAttribute('data-needs').split(' ').every(function (k) { return lookup(k); });
    if (!ok) el.hidden = true;
  });
  document.title = W.first.name + ' & ' + W.second.name + ' — Nikkah Invitation';

  /* ---------- calendar ---------- */
  (function buildCalendar() {
    var cal = $('#calendar');
    if (!main) { cal.hidden = true; return; }
    var html = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(function (d) {
      return '<span class="cal__wd" role="columnheader">' + d + '</span>';
    }).join('');
    var first = new Date(Date.UTC(main.y, main.m, 1)).getUTCDay();
    var days = new Date(Date.UTC(main.y, main.m + 1, 0)).getUTCDate();
    for (var i = 0; i < first; i++) html += '<span></span>';
    for (var d = 1; d <= days; d++) {
      if (d === main.d) {
        html += '<span class="cal__d is-day" role="gridcell" aria-label="' + d + ' ' + MONTHS[main.m] + ', wedding day">' + d +
          '<svg class="cal__heart" viewBox="0 0 40 36" aria-hidden="true"><path pathLength="100" d="M21 34C10 27 2.5 20 2.5 12.2A8.6 8.6 0 0 1 20 8a8.6 8.6 0 0 1 17.5 4.2C37.5 20 30 27 19 34.5"/></svg></span>';
      } else {
        html += '<span class="cal__d" role="gridcell">' + d + '</span>';
      }
    }
    cal.innerHTML = html;
    var heart = $('.cal__heart path', cal);
    if (heart) { heart.style.strokeDasharray = '100'; heart.style.strokeDashoffset = '100'; }
  })();

  /* ---------- countdown ---------- */
  (function countdown() {
    var box = $('#countdown'), done = $('#countdownDone');
    if (isNaN(target)) { box.hidden = true; return; }
    var els = { d: $('#cdD'), h: $('#cdH'), m: $('#cdM'), s: $('#cdS') };
    var timer;
    function set(el, v) {
      if (el.textContent !== v) {
        el.textContent = v;
        if (!reduceMotion) { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
      }
    }
    function update() {
      var diff = target - Date.now();
      if (diff <= 0) {
        clearInterval(timer);
        box.hidden = true;
        var sameDay = diff > -24 * 3600 * 1000;
        done.textContent = sameDay ? 'The celebration is today!' : 'Thank you for celebrating with us';
        done.hidden = false;
        return;
      }
      var s = Math.floor(diff / 1000);
      set(els.d, String(Math.floor(s / 86400)).padStart(2, '0'));
      set(els.h, pad2(Math.floor(s % 86400 / 3600)));
      set(els.m, pad2(Math.floor(s % 3600 / 60)));
      set(els.s, pad2(s % 60));
    }
    update();
    timer = setInterval(update, 1000);
  })();

  /* ---------- events ---------- */
  function mapLink(ev) {
    if (ev.mapsUrl) return ev.mapsUrl;
    if (!ev.address) return '';
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([ev.venue, ev.address].filter(Boolean).join(', '));
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  (function buildEvents() {
    var list = $('#eventList');
    var evs = (W.events || []).filter(function (e) { return e && e.title; });
    if (evs.length > 2) list.classList.add('events--many');
    list.innerHTML = evs.map(function (ev, i) {
      var p = parts(ev.date), end = parts(ev.endTime), link = mapLink(ev);
      var time = fmtTime(p) + (end && end.h != null ? ' – ' + fmtTime(end) : '');
      return '<article class="event rv" style="--d:' + (0.3 + i * 0.25) + 's">' +
        '<h3 class="event__title">' + esc(ev.title) + '</h3>' +
        (p ? '<p class="event__when">' + esc(fmtLongDate(p)) + '</p>' : '') +
        (time ? '<p class="event__time">' + esc(time) + '</p>' : '') +
        (ev.venue ? '<p class="event__venue">' + esc(ev.venue) + '</p>' : '') +
        (ev.address ? '<p class="event__addr">' + esc(ev.address) + '</p>' : '') +
        (link ? '<a class="btn btn--wine btn--sm" href="' + esc(link) + '" target="_blank" rel="noopener">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>Get Directions</a>' : '') +
        '</article>';
    }).join('');
  })();

  /* ---------- contacts ---------- */
  (function buildContacts() {
    var ul = $('#contactList');
    ul.innerHTML = (W.contacts || []).filter(function (c) { return c && c.phone; }).map(function (c) {
      return '<li>' + esc(c.name) + ': <a href="tel:' + esc(c.phone.replace(/[^\d+]/g, '')) + '">' + esc(c.phone) + '</a></li>';
    }).join('');
  })();

  /* ---------- sheets (modals) ---------- */
  var lastFocus = null;
  function openSheet(el) {
    lastFocus = document.activeElement;
    el.hidden = false;
    var f = $('input, button.btn, a.btn', el);
    if (f) setTimeout(function () { f.focus(); }, 50);
  }
  function closeSheet(el) {
    el.hidden = true;
    if (lastFocus) lastFocus.focus();
  }
  $$('.sheet').forEach(function (sh) {
    $$('[data-close]', sh).forEach(function (b) { b.addEventListener('click', function () { closeSheet(sh); }); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') $$('.sheet').forEach(function (sh) { if (!sh.hidden) closeSheet(sh); });
  });

  /* ---------- toast ---------- */
  var toastT;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  /* ---------- add to calendar ---------- */
  var coupleName = W.first.name + ' & ' + W.second.name;
  function utcStamp(ms) { return new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
  function calEvents() {
    var evs = (W.events || []).filter(function (e) { return e && e.title && !isNaN(Date.parse(e.date)); });
    if (!evs.length && !isNaN(target)) evs = [{ title: 'Wedding', date: W.date }];
    return evs.map(function (e) {
      var s = Date.parse(e.date), en = Date.parse(e.endTime);
      return { title: e.title + ' — ' + coupleName, start: s, end: isNaN(en) ? s + 3 * 3600e3 : en,
               loc: [e.venue, e.address].filter(Boolean).join(', ') };
    });
  }
  (function setupCalendar() {
    var btn = $('#addCalBtn'), evs = calEvents();
    if (!evs.length) { btn.hidden = true; return; }
    var first = evs[0];
    var details = 'You are invited to the wedding of ' + coupleName + '.\n\n' + evs.map(function (e) { return e.title; }).join('\n');
    $('#gcalLink').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent(first.title) +
      '&dates=' + utcStamp(first.start) + '/' + utcStamp(first.end) +
      '&details=' + encodeURIComponent(details) +
      (first.loc ? '&location=' + encodeURIComponent(first.loc) : '');
    btn.addEventListener('click', function () { openSheet($('#calSheet')); });
    $('#icsBtn').addEventListener('click', function () {
      var icsEsc = function (s) { return String(s).replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n'); };
      var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
      evs.forEach(function (e, i) {
        lines.push('BEGIN:VEVENT', 'UID:wedding-' + e.start + '-' + i + '@invitation', 'DTSTAMP:' + utcStamp(Date.now()),
          'DTSTART:' + utcStamp(e.start), 'DTEND:' + utcStamp(e.end), 'SUMMARY:' + icsEsc(e.title),
          'DESCRIPTION:' + icsEsc(details));
        if (e.loc) lines.push('LOCATION:' + icsEsc(e.loc));
        lines.push('BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(e.title), 'END:VALARM', 'END:VEVENT');
      });
      lines.push('END:VCALENDAR');
      var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'wedding.ics';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      closeSheet($('#calSheet'));
      toast('Calendar file downloaded');
    });
  })();

  /* ---------- RSVP via WhatsApp ---------- */
  (function setupRsvp() {
    var form = $('#rsvpForm'), err = $('#rsvpErr'), guests = $('.guests', form);
    $('#rsvpBtn').addEventListener('click', function () { openSheet($('#rsvpSheet')); });
    form.addEventListener('change', function () {
      guests.hidden = form.attend.value === 'no';
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      if (!name) { err.textContent = 'Please enter your name.'; form.name.focus(); return; }
      err.textContent = '';
      var yes = form.attend.value === 'yes';
      var n = Math.max(1, Math.min(20, parseInt(form.guests.value, 10) || 1));
      var msg = 'Assalamu Alaikum! RSVP for the wedding of ' + coupleName + '\n\n' +
        'Name: ' + name + '\n' +
        (yes ? 'Attending: Yes, in shaa Allah\nGuests: ' + n : 'Attending: Sorry, unable to attend') +
        (form.message.value.trim() ? '\nMessage: ' + form.message.value.trim() : '');
      var num = String((W.rsvp && W.rsvp.whatsapp) || '').replace(/\D/g, '');
      window.open('https://wa.me/' + num + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      closeSheet($('#rsvpSheet'));
      toast('Opening WhatsApp…');
    });
  })();

  /* ---------- share ---------- */
  $('#shareBtn').addEventListener('click', function () {
    var data = { title: document.title, text: 'You are invited to the wedding of ' + coupleName, url: location.href.split('#')[0] };
    if (navigator.share) {
      navigator.share(data).catch(function () {});
    } else if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(data.url).then(function () { toast('Link copied'); }, function () { toast(data.url); });
    } else {
      toast(data.url);
    }
  });

  /* ---------- music ---------- */
  var audio = $('#bgm'), mBtn = $('#musicBtn'), wantMusic = false, fadeT;
  audio.volume = 0;
  function setMusicUI(on) {
    mBtn.classList.toggle('is-playing', on);
    mBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    mBtn.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
  }
  function fadeTo(v, ms, cb) {
    clearInterval(fadeT);
    var from = audio.volume, steps = Math.max(1, Math.round(ms / 50)), i = 0;
    fadeT = setInterval(function () {
      i++;
      audio.volume = Math.max(0, Math.min(1, from + (v - from) * (i / steps)));
      if (i >= steps) { clearInterval(fadeT); if (cb) cb(); }
    }, 50);
  }
  function playMusic() {
    wantMusic = true;
    var p = audio.play();
    setMusicUI(true);
    fadeTo(0.7, 1800);
    if (p && p.catch) p.catch(function () { wantMusic = false; setMusicUI(false); });
  }
  function pauseMusic(keepIntent) {
    if (!keepIntent) wantMusic = false;
    setMusicUI(false);
    fadeTo(0, 400, function () { audio.pause(); });
  }
  mBtn.addEventListener('click', function () { if (wantMusic) pauseMusic(); else playMusic(); });
  audio.addEventListener('pause', function () { if (!wantMusic) setMusicUI(false); });
  audio.addEventListener('playing', function () { if (wantMusic) setMusicUI(true); });
  // pause when the guest switches app/tab, resume when they come back
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (wantMusic) { clearInterval(fadeT); audio.pause(); } }
    else if (wantMusic) { audio.play().catch(function () {}); fadeTo(0.7, 800); }
  });

  /* ---------- falling petals ---------- */
  var petals = (function () {
    var cv = $('#petals'), ctx = cv.getContext('2d'), list = [], raf = 0, w, h, dpr;
    var colors = [['#8e2a42', '#5c1426'], ['#c27a88', '#8e3b4f'], ['#e9c3c3', '#b9727f'], ['#a83a52', '#6b1a2c']];
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function make(initial) {
      var s = 7 + Math.random() * 9;
      return { x: Math.random() * w, y: initial ? Math.random() * h : -20 - Math.random() * 80, s: s,
        vy: .35 + Math.random() * .6, vx: -.2 + Math.random() * .5, rot: Math.random() * 6.28, vr: -.02 + Math.random() * .04,
        flip: Math.random() * 6.28, vf: .02 + Math.random() * .03, sway: Math.random() * 6.28,
        c: colors[Math.floor(Math.random() * colors.length)], a: .55 + Math.random() * .4 };
    }
    function draw(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, Math.abs(Math.cos(p.flip)) * .8 + .2);
      ctx.globalAlpha = p.a;
      var g = ctx.createLinearGradient(-p.s, 0, p.s, 0);
      g.addColorStop(0, p.c[0]); g.addColorStop(1, p.c[1]);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, -p.s);
      ctx.bezierCurveTo(p.s * .9, -p.s * .7, p.s * .8, p.s * .6, 0, p.s);
      ctx.bezierCurveTo(-p.s * .8, p.s * .6, -p.s * .9, -p.s * .7, 0, -p.s);
      ctx.fill();
      ctx.restore();
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < list.length; i++) {
        var p = list[i];
        p.sway += .012;
        p.x += p.vx + Math.sin(p.sway) * .45;
        p.y += p.vy;
        p.rot += p.vr; p.flip += p.vf;
        if (p.y > h + 20 || p.x < -30 || p.x > w + 30) list[i] = make(false);
        draw(list[i]);
      }
      raf = requestAnimationFrame(frame);
    }
    return {
      start: function () {
        if (reduceMotion || raf) return;
        resize();
        var n = Math.round(Math.min(28, Math.max(12, w / 45)));
        for (var i = 0; i < n; i++) list.push(make(true));
        addEventListener('resize', resize);
        document.addEventListener('visibilitychange', function () {
          if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
          else if (!raf) raf = requestAnimationFrame(frame);
        });
        raf = requestAnimationFrame(frame);
      }
    };
  })();

  /* ---------- smooth scrolling (one continuous page) ----------
     Mouse wheel & keyboard get eased, inertia-style scrolling;
     touch devices keep their native momentum scrolling. */
  var smooth = (function () {
    var current = window.scrollY, target = current, raf = 0, ease = 0.085;
    function maxY() { return document.documentElement.scrollHeight - window.innerHeight; }
    function clamp(v) { return Math.max(0, Math.min(maxY(), v)); }
    function blocked() {
      return document.body.classList.contains('is-locked') || $$('.sheet').some(function (s) { return !s.hidden; });
    }
    function loop() {
      current += (target - current) * ease;
      if (Math.abs(target - current) < 0.5) current = target;
      window.scrollTo(0, current);
      raf = current === target ? 0 : requestAnimationFrame(loop);
    }
    function go(y) {
      target = clamp(y);
      if (reduceMotion) { current = target; window.scrollTo(0, target); return; }
      if (!raf) { current = window.scrollY; raf = requestAnimationFrame(loop); }
    }
    function stop() { cancelAnimationFrame(raf); raf = 0; current = target = window.scrollY; }
    // keep in sync with native scrolling (touch, scrollbar drag, find-in-page…)
    addEventListener('scroll', function () { if (!raf) current = target = window.scrollY; }, { passive: true });
    addEventListener('touchstart', function () { if (raf) stop(); }, { passive: true });
    addEventListener('resize', function () { target = clamp(target); });
    addEventListener('wheel', function (e) {
      if (e.ctrlKey || blocked() || reduceMotion) return;
      if (e.target.closest && e.target.closest('.sheet')) return;
      e.preventDefault();
      var d = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1);
      if (!raf) target = window.scrollY;
      go(target + d);
    }, { passive: false });
    addEventListener('keydown', function (e) {
      if (blocked() || e.altKey || e.ctrlKey || e.metaKey) return;
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'button' && (e.key === ' ' || e.key === 'Enter')) return;
      var page = innerHeight * 0.85, map = { ArrowDown: 90, ArrowUp: -90, PageDown: page, PageUp: -page, ' ': e.shiftKey ? -page : page };
      if (e.key === 'Home') { e.preventDefault(); return go(0); }
      if (e.key === 'End') { e.preventDefault(); return go(maxY()); }
      if (map[e.key] != null) { e.preventDefault(); go((raf ? target : window.scrollY) + map[e.key]); }
    });
    return { toEl: function (el) { go(el.getBoundingClientRect().top + window.scrollY); } };
  })();

  /* ---------- reveal on scroll + navigation dots ---------- */
  var scenes = $$('.scene'), dots = $('#dots');
  scenes.forEach(function (sc, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Go to ' + (sc.getAttribute('aria-label') || 'section ' + (i + 1)));
    b.addEventListener('click', function () { smooth.toEl(sc); });
    dots.appendChild(b);
  });
  var dotBtns = $$('button', dots);
  var revealEls = $$('.scene:not(#opening) .rv, .cal');
  if ('IntersectionObserver' in window) {
    // each element animates in as it scrolls into view
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); reveal.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(function (el) { reveal.observe(el); });
    // the dot for whichever section crosses the middle of the screen
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var i = scenes.indexOf(en.target);
        dotBtns.forEach(function (b, j) { b.setAttribute('aria-current', j === i ? 'true' : 'false'); });
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    scenes.forEach(function (s) { spy.observe(s); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }
  $('.scroll-hint').addEventListener('click', function (e) {
    e.preventDefault();
    smooth.toEl($('#invite'));
  });

  /* ---------- opening ---------- */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  $('#openBtn').addEventListener('click', function () {
    document.body.classList.add('is-open');
    document.body.classList.remove('is-locked');
    window.scrollTo(0, 0);
    playMusic();
    petals.start();
  });
})();
