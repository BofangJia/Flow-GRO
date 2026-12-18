/* Flow-GRO project page: everything but the title page and the end page (hero.js).
   - results: two tabs, as on the VPP2 page
   - real-robot episodes: a gallery of cards (one per setting and task, data in rollouts.js) and a player that shows the
     episodes of the four methods on that task side by side
   - copying the BibTeX */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function load(v) { if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src; }
  function play(v) { load(v); var p = v.play(); if (p && p.catch) p.catch(function () {}); }

  // ---- results: two tabs ------------------------------------------------------------------------------------------
  var results = document.getElementById('results');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs .tab'));
  var select = function (tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    var top = results.getBoundingClientRect().top;  // the bar is stuck at the top: show the new panel from its start
    if (top < 0) window.scrollTo({ top: top + window.pageYOffset, behavior: 'instant' });
  };
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {  // arrow keys move between the tabs
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var next = tabs[(i + d + tabs.length) % tabs.length];
      select(next);
      next.focus();
    });
  });

  // ---- real-robot episodes -----------------------------------------------------------------------------------------
  // A card per setting and task shows Flow-GRO's episode (hovering previews it), and its player shows it next to the
  // episodes of the three baselines on the same task: the four clips have the same length and loop together, and each
  // shows its outcome once its episode has ended.
  var DATA = window.FLOWGRO_ROLLOUTS, gallery = document.getElementById('gallery'), player = document.getElementById('player');
  var SETTINGS = [  // key, name, description
    ['single', 'Single-Task Policies', 'Each policy is trained on this task alone.'],
    ['multi', 'One Multi-Task Policy', 'One policy per method is trained jointly on all four tasks.']
  ];
  var METHODS = [['adapter', 'VLA-Adapter-Pro'], ['pi0', '&pi;<sub>0</sub>'], ['pi05', '&pi;<sub>0.5</sub>'], ['flowgro', 'Flow-GRO (Ours)']];
  var ICON = {
    play: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 1.2v9.6L10.6 6z" fill="currentColor"/></svg>',
    success: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.3 5 8.7l4.6-5"/></svg>',
    failure: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3.2 3.2l5.6 5.6M8.8 3.2l-5.6 5.6"/></svg>'
  };
  var VIDEOS = './static/videos/rollouts/', CARDS = './static/images/rollouts/';
  var hoverable = !reduce && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (DATA && gallery && player) {
    var items = [];
    SETTINGS.forEach(function (s) {
      DATA[s[0]].forEach(function (t) {
        items.push({ stem: s[0] + '_' + t.slug, setting: s[0], settingName: s[1], note: s[2], task: t.task,
                     title: t.title, clips: t.clips });
      });
    });
    var badge = function (it) {
      var c = it.clips.flowgro;
      return it.setting === 'single' ? c.rate.toFixed(1) + '% success' : 'One policy, ' + c.rate.toFixed(1) + '% avg.';
    };
    gallery.innerHTML = items.map(function (it, i) {
      return '<button class="tile" type="button" data-i="' + i + '" data-setting="' + it.setting + '" aria-label="Play ' + it.task + ': ' +
        it.title + ', ' + it.settingName + '">' +
        '<img class="tile-img" src="' + CARDS + it.stem + '.jpg" alt="" width="720" height="720" loading="lazy">' +
        (hoverable ? '<video class="tile-video" muted loop playsinline preload="none" data-src="' + VIDEOS + it.stem + '_flowgro.mp4"></video>' : '') +
        '<span class="tile-shade"></span><span class="tile-mark">Flow-GRO</span>' +
        '<span class="tile-rate">' + badge(it) + '</span>' +
        '<span class="tile-play">' + ICON.play + 'Play Video</span>' +
        '<span class="tile-title">' + it.title + '</span><span class="tile-bar"><i></i></span></button>';
    }).join('');
    var tiles = Array.prototype.slice.call(gallery.querySelectorAll('.tile'));

    // one setting at a time, a card per task
    var chips = Array.prototype.slice.call(document.querySelectorAll('#rollouts .filters button'));
    var showSetting = function (setting) {
      chips.forEach(function (x) {
        var on = x.dataset.filter === setting;
        x.classList.toggle('is-active', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      tiles.forEach(function (t) { t.hidden = t.dataset.setting !== setting; });
    };
    chips.forEach(function (b) { b.addEventListener('click', function () { showSetting(b.dataset.filter); }); });
    showSetting('single');

    // hover preview with a progress bar
    if (hoverable) tiles.forEach(function (tile) {
      var v = tile.querySelector('.tile-video'), bar = tile.querySelector('.tile-bar i'), raf = 0;
      var tick = function () {
        if (v.duration) bar.style.width = (100 * v.currentTime / v.duration) + '%';
        raf = requestAnimationFrame(tick);
      };
      v.addEventListener('playing', function () { if (tile.matches(':hover')) tile.classList.add('is-previewing'); });
      tile.addEventListener('mouseenter', function () { load(v); v.currentTime = 0; play(v); cancelAnimationFrame(raf); tick(); });
      tile.addEventListener('mouseleave', function () {
        v.pause(); tile.classList.remove('is-previewing'); cancelAnimationFrame(raf); bar.style.width = '0';
      });
    });

    // player
    var pairEl = document.getElementById('player-pair'), current = 0, sync = 0;
    var clip = function (it, m) {
      var c = it.clips[m[0]], src = VIDEOS + it.stem + '_' + m[0], ours = m[0] === 'flowgro';
      var rate = it.setting === 'single' ? c.rate.toFixed(1) + '% over 60 episodes' : c.rate.toFixed(1) + '% avg. over four tasks';
      return '<figure class="pv' + (ours ? ' is-ours' : '') + '"><div class="pv-frame" data-end="' + c.end + '">' +
        '<video muted loop playsinline preload="auto" poster="' + src + '.jpg" src="' + src + '.mp4" aria-label="' +
        m[1].replace(/<[^>]+>/g, '') + '"></video>' +
        '<span class="outcome ' + c.outcome + '">' + ICON[c.outcome] + (c.outcome === 'success' ? 'Success' : 'Failure') + '</span></div>' +
        '<figcaption><b>' + m[1] + '</b><span>' + rate + '</span></figcaption></figure>';
    };
    var stop = function () {
      clearInterval(sync);
      pairEl.querySelectorAll('video').forEach(function (v) { v.pause(); v.removeAttribute('src'); v.load(); });
      pairEl.innerHTML = '';
    };
    var show = function (i) {
      var it = items[i];
      stop();
      current = i;
      document.getElementById('player-cond').textContent = it.settingName;
      document.getElementById('player-title').textContent = it.task + ': ' + it.title + '.';
      document.getElementById('player-note').textContent = it.note + ' The four episodes play together at 4× speed. Click a video to pause.';
      pairEl.innerHTML = METHODS.map(function (m) { return clip(it, m); }).join('');
      var vids = Array.prototype.slice.call(pairEl.querySelectorAll('video')), clock = vids[vids.length - 1];
      vids.forEach(function (v) {
        var frame = v.parentNode, end = parseFloat(frame.dataset.end);
        v.addEventListener('timeupdate', function () { frame.classList.toggle('is-ended', v.currentTime >= end - 0.05); });
        v.addEventListener('click', function () {
          var resume = clock.paused;
          vids.forEach(function (x) { if (resume) play(x); else x.pause(); });
        });
        play(v);
      });
      sync = setInterval(function () {  // Flow-GRO's clip keeps the clock
        var t = clock.currentTime;
        if (clock.paused) return;
        vids.forEach(function (v) { if (v !== clock && Math.abs(v.currentTime - t) > 0.2 && !v.seeking) v.currentTime = t; });
      }, 1000);
    };
    var open = function (i) {
      player.hidden = false;
      document.body.style.overflow = 'hidden';
      show(i);
      player.querySelector('.close').focus();
    };
    var close = function () {  // back to the card last shown, under its setting
      if (player.hidden) return;
      stop();
      player.hidden = true;
      document.body.style.overflow = '';
      showSetting(items[current].setting);
      tiles[current].focus();
    };
    var step = function (d) { show((current + d + items.length) % items.length); };  // through all cards
    tiles.forEach(function (t) { t.addEventListener('click', function () { open(+t.dataset.i); }); });
    player.addEventListener('click', function (e) {
      if (e.target === player) { close(); return; }
      var b = e.target.closest('.nav-btn');
      if (!b) return;
      if (b.classList.contains('close')) close(); else step(+b.dataset.step);
    });
    document.addEventListener('keydown', function (e) {
      if (player.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    });
  }

  // ---- BibTeX ------------------------------------------------------------------------------------------------------
  var copy = document.querySelector('.citation .copy');
  if (copy) {
    copy.addEventListener('click', function () {
      var text = document.querySelector('.citation pre').innerText;
      var done = function (ok) {
        copy.textContent = ok ? 'Copied' : 'Select and copy';
        setTimeout(function () { copy.textContent = 'Copy BibTeX'; }, 1400);
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      else done(false);
    });
  }
})();
