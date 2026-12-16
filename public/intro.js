/* Intro: Fernseher mit dauerhaft drehendem Logo. Darunter laufen Bilder und Clips –
   entweder nach deiner Timeline aus dem Editor (Reihenfolge, Dauer, Übergang) oder automatisch.
   Klick, Enter oder Scrollen zoomt in den Bildschirm hinein. */
(function () {
  var K = window.Kit, A = window.SiteAPI, html = document.documentElement;
  var PREVIEW = /[?&]preview\b/.test(location.search) || location.hash === '#jr-preview';
  var $ = function (id) { return document.getElementById(id); };
  var box = $('intro'), tv = $('tv'), media = $('tvMedia'), logo = $('tvLogo'), cv = $('tvStatic'), scr = $('tvScreen');
  if (!box) return;
  var ctx = cv.getContext('2d'), RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cfg = null, list = [], recs = [], timers = [], running = false, leaving = false, noiseOn = 0, raf = 0, pos = 0, manual = false;
  var probe = document.createElement('canvas'); probe.width = 8; probe.height = 6; var pctx = probe.getContext('2d', { willReadFrequently: true });

  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  // ---------- Bildrauschen ----------
  var nimg = ctx.createImageData(cv.width, cv.height), last = 0;
  function drawNoise() { var d = nimg.data; for (var i = 0; i < d.length; i += 4) { var v = Math.random() * 255 | 0; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } ctx.putImageData(nimg, 0, 0); }
  function loop(t) {
    raf = requestAnimationFrame(loop);
    if (t - last < 50) return; last = t;
    cv.style.opacity = noiseOn > 0 ? .35 : .05; drawNoise();
  }
  function burst(ms) { noiseOn++; later(function () { noiseOn--; }, ms || 120); }

  // Lichtfarbe des Raums aus dem aktuellen Bild (kühl getönt wie im Plakat)
  function glowFrom(el) {
    try { pctx.drawImage(el, 0, 0, 8, 6); var d = pctx.getImageData(0, 0, 8, 6).data, r = 0, g = 0, b = 0;
      for (var i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
      var n = d.length / 4; setGlow(r / n, g / n, b / n);
    } catch (e) { setGlow(60, 90, 130); }
  }
  function setGlow(r, g, b) { box.style.setProperty('--g', (r * .45 + 40 | 0) + ',' + (g * .55 + 60 | 0) + ',' + (b * .6 + 95 | 0)); }

  // ---------- Was läuft auf dem Bildschirm ----------
  function collect(d) {
    var I = d.intro || {}, out = [];
    // 1. Eigene Timeline aus dem Editor
    (I.items || []).forEach(function (it) {
      if (it && it.src) out.push({ type: it.type === 'video' ? 'video' : 'image', src: it.src, dur: Math.max(.1, +it.dur || 1), fx: it.fx || 'cut', from: +it.from || 0 });
    });
    if (out.length) { manual = true; return out; }
    manual = false;
    // 2. Älteres Format: ein Snippet-Video und/oder eigene Bilder
    if (I.video) out.push({ type: 'video', src: I.video, dur: 9999, fx: 'cut' });
    (I.images || []).forEach(function (p) { if (p && p.src) out.push({ type: 'image', src: p.src }); });
    if (out.length) return out;
    // 3. Automatisch aus Filmen und Fotos
    (d.sections || []).forEach(function (s) {
      if (s.visible === false || s.locked) return;
      if (s.type === 'hero' && s.image) out.push({ type: 'image', src: s.image });
      if (s.type === 'films') (s.items || []).forEach(function (f) {
        if (!f || f.locked || f.nda || f.visible === false) return;
        var id = f.youtube && A.ytId(f.youtube), src = f.image || (id ? A.ytThumb(id) : '');
        if (src) out.push({ type: 'image', src: src });
      });
      if (s.type === 'photos') (s.items || []).forEach(function (x) {
        if (!x || x.locked) return;
        (x.photos || []).slice(0, 3).forEach(function (p) { out.push({ type: 'image', src: p.src }); });
      });
    });
    var seen = {}; out = out.filter(function (x) { if (seen[x.src]) return false; seen[x.src] = 1; return true; });
    return out.slice(0, 16);
  }
  function autoLen() { return 3 + Math.random() * 1.5; }

  // Vorladen: Bilder erst zeigen, wenn sie fertig dekodiert sind (sonst blitzt Schwarz auf)
  function prepare() {
    media.innerHTML = ''; recs = [];
    list.forEach(function (it) {
      var rec = { it: it, ok: false, el: null };
      if (it.type === 'video') {
        var v = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
        v.loop = it.dur > 60; v.src = it.src; v.oncanplay = function () { rec.ok = true; }; rec.el = v;
        // Bei Ausschnitten direkt an die Startstelle springen, damit dort vorgepuffert wird
        if (it.from) v.addEventListener('loadedmetadata', function () { try { v.currentTime = it.from; } catch (e) {} }, { once: true });
      } else {
        var im = new Image(); im.alt = ''; im.decoding = 'sync';
        im.onload = function () { var ok = function () { rec.ok = true; }; if (im.decode) im.decode().then(ok, ok); else ok(); };
        im.onerror = function () { rec.bad = true; }; im.src = it.src; rec.el = im;
      }
      media.appendChild(rec.el); recs.push(rec);
    });
  }

  // Übergang „Senderwechsel“: kurz Rauschen, Bildrollen und Farbversatz – das neue Bild bleibt dabei sichtbar
  // ---------- Sender-Skip: animiertes Zwischenbild wie beim Umschalten am Röhrenfernseher ----------
  // Buntes Bildrauschen („Ameisenkrieg“), helle Streifen, ein durchlaufender Balken und horizontaler Versatz.
  var sk = $('tvSkip'), skx = sk && sk.getContext('2d'), skImg = skx && skx.createImageData(sk.width, sk.height), skRaf = 0;
  function skipFrame(p) {
    var W = sk.width, H = sk.height, d = skImg.data, band = (p * 1.6 % 1) * H, bw = H * .16;
    var streaks = {}; for (var k = 0; k < 6; k++) streaks[Math.random() * H | 0] = 1 + Math.random() * 1.5;
    for (var y = 0; y < H; y++) {
      var inBand = Math.abs(y - band) < bw ? 1 - Math.abs(y - band) / bw : 0;
      var boost = 1 + inBand * .9 + (streaks[y] || 0), shift = inBand > .3 || streaks[y] ? (Math.random() * 18 - 9) | 0 : 0;
      var tr = .75 + Math.random() * .3, tg = .7 + Math.random() * .25, tb = .95 + Math.random() * .2;
      for (var x = 0; x < W; x++) {
        var i = (y * W + ((x + shift + W) % W)) * 4, v = Math.random() * 200 * boost, c = Math.random();
        if (c < .012) { d[i] = 255; d[i + 1] = 40; d[i + 2] = 200; } else if (c < .028) { d[i] = 40; d[i + 1] = 230; d[i + 2] = 255; }
        else { d[i] = Math.min(255, v * tr); d[i + 1] = Math.min(255, v * tg); d[i + 2] = Math.min(255, v * tb); }
        d[i + 3] = 255;
      }
    }
    skx.putImageData(skImg, 0, 0);
  }
  function skipFx(ms, mid) {
    if (!sk) { if (mid) mid(); return; }
    cancelAnimationFrame(skRaf); var t0 = performance.now(), switched = false;
    sk.style.opacity = 1;
    (function step(now) {
      var p = (now - t0) / ms;
      if (!switched && p >= .45) { switched = true; if (mid) mid(); }
      if (p >= 1) { sk.style.opacity = 0; return; }
      skipFrame(p); skRaf = requestAnimationFrame(step);
    })(t0);
  }
  function channelFx() {}

  function nextCut() {
    if (!running) return;
    var ready = recs.filter(function (r) { return r.ok && !r.bad; });
    if (!ready.length) return later(nextCut, 100);
    var r;
    if (manual) { // feste Reihenfolge; noch nicht geladene Einträge werden kurz abgewartet
      r = recs[pos % recs.length];
      if (r.bad) { pos++; return later(nextCut, 0); }
      if (!r.ok) return later(nextCut, 80);
    } else r = ready[pos % ready.length];
    pos++;
    var fx = manual ? r.it.fx : (pos > 1 ? 'channel' : 'cut'); // Sender-Skip bei jedem Sequenzwechsel
    var swap = function () {
      recs.forEach(function (x) { if (x !== r) { x.el.classList.remove('show'); if (x.el.tagName === 'VIDEO') { try { x.el.pause(); } catch (e) {} } } });
      if (r.el.tagName === 'VIDEO') { try { r.el.currentTime = r.it.from || 0; } catch (e) {} var p = r.el.play(); if (p && p.catch) p.catch(function () {}); }
      r.el.classList.add('show');
    };
    if (fx === 'channel') skipFx(300, swap); else swap();
    later(function () { glowFrom(r.el); }, 30);
    if (r.it.dur > 60 && recs.length === 1) return; // einzelnes Snippet-Video läuft einfach weiter
    later(nextCut, (manual ? r.it.dur : (r.it.type === 'video' ? 6 : autoLen())) * 1000);
  }

  function start(d) {
    stop(true);
    cfg = d.intro || {}; leaving = false; running = true; pos = 0;
    list = collect(d);
    box.classList.remove('entering', 'leaving'); tv.style.transition = ''; tv.style.transform = '';
    $('introEnter').textContent = cfg.button || 'Website betreten';
    var mark = K.logoHTML(cfg, d.site || {});
    logo.innerHTML = '<div class="lg-pos"><div class="lg-fl">' + mark + '</div></div>';
    var onlyLogo = cfg.screen === 'logo'; logo.classList.toggle('float', onlyLogo || !!cfg.logoFloat); box.classList.toggle('only-logo', onlyLogo);
    if (onlyLogo) { list = []; setGlow(60, 95, 140); } var top = $('cinMark'); if (top) { top.innerHTML = mark; [].forEach.call(top.querySelectorAll('[data-l3d]'), function (h) { h.dataset.motion = 'still'; }); } // oben steht das Logo still, im Bildschirm dreht es sich
    logo.style.setProperty('--lx', +cfg.logoX || 0); logo.style.setProperty('--ly', +cfg.logoY || 0); logo.style.setProperty('--ls', +cfg.logoSize || 100);
    if (window.Logo3D) Logo3D.hydrate(box);
    logo.classList.remove('show');
    if (list.length) prepare(); else media.innerHTML = '';
    tv.classList.remove('on'); void tv.offsetWidth;
    if (!raf) raf = requestAnimationFrame(loop);
    later(function () {
      tv.classList.add('on'); burst(450);
      later(function () { logo.classList.add('show'); if (list.length) nextCut(); }, 650);
    }, RM ? 0 : 500);
  }
  function stop(keepVisible) {
    clearTimers(); running = false; cancelAnimationFrame(raf); raf = 0; noiseOn = 0;
    [].forEach.call(media.querySelectorAll('video'), function (v) { try { v.pause(); } catch (e) {} });
    if (!keepVisible) { media.innerHTML = ''; tv.classList.remove('on'); logo.classList.remove('show'); }
  }

  function enter() {
    if (leaving || !html.classList.contains('intro-on')) return;
    leaving = true;
    try { if (cfg && cfg.once !== false && !PREVIEW) sessionStorage.setItem('jr-intro-seen', '1'); } catch (e) {}
    clearTimers(); burst(500);
    var done = function () { html.classList.remove('intro-on'); box.classList.remove('entering', 'leaving'); tv.style.transition = ''; tv.style.transform = ''; stop(); };
    if (RM) { box.classList.add('leaving'); return setTimeout(done, 700); }
    var r = scr.getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
    var sc = Math.max(vw / r.width, vh / r.height) * 1.15;
    var dx = vw / 2 - (r.left + r.width / 2), dy = vh / 2 - (r.top + r.height / 2);
    box.classList.add('entering');
    tv.style.transition = 'transform 1.1s cubic-bezier(.75,0,.2,1)';
    tv.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + sc + ')';
    setTimeout(function () { box.classList.add('leaving'); }, 800);
    setTimeout(done, 1600);
  }

  $('introEnter').addEventListener('click', enter);
  scr.addEventListener('click', enter);
  document.addEventListener('keydown', function (e) {
    if (!html.classList.contains('intro-on')) return;
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape' || e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); enter(); }
  });
  box.addEventListener('wheel', function (e) { if (Math.abs(e.deltaY) > 8) enter(); }, { passive: true });
  var ty = null;
  box.addEventListener('touchstart', function (e) { ty = e.touches[0].clientY; }, { passive: true });
  box.addEventListener('touchmove', function (e) { if (ty != null && Math.abs(ty - e.touches[0].clientY) > 40) { ty = null; enter(); } }, { passive: true });

  // Nach dem Laden der Inhalte: Einstellungen übernehmen
  document.addEventListener('jr-rendered', function (e) {
    var d = e.detail; if (!d || PREVIEW) return;
    var I = d.intro || {};
    if (I.enabled === false) { html.classList.remove('intro-on'); stop(); return; }
    if (html.classList.contains('intro-on') && !running && !leaving) start(d);
  });
  if (!PREVIEW) setTimeout(function () { if (html.classList.contains('intro-on') && !running && !leaving) start(K.normalize({ sections: [] })); }, 3500);

  // Im Editor: „Intro abspielen“
  if (PREVIEW) window.addEventListener('message', function (e) {
    var m = e.data || {};
    if (m.type === 'jr-intro' && m.data) { html.classList.add('intro-on'); start(K.normalize(JSON.parse(JSON.stringify(m.data)))); }
    if (m.type === 'jr-intro-tune' && m.intro) {
      if (!html.classList.contains('intro-on') || !running) { html.classList.add('intro-on'); start(K.normalize(JSON.parse(JSON.stringify(m.data)))); return; }
      var I = m.intro; cfg = I;
      if (m.rebuild || (I.screen || 'montage') !== (box.classList.contains('only-logo') ? 'logo' : 'montage')) { html.classList.add('intro-on'); return start(K.normalize(JSON.parse(JSON.stringify(m.data)))); }
      logo.classList.toggle('float', I.screen === 'logo' || !!I.logoFloat);
      if (false) { var mk = K.logoHTML(I, m.site || {}); logo.querySelector('.lg-pos').innerHTML = mk; var tp = $('cinMark'); if (tp) { tp.innerHTML = mk; [].forEach.call(tp.querySelectorAll('[data-l3d]'), function (h) { h.dataset.motion = 'still'; }); } if (window.Logo3D) Logo3D.hydrate(box); }
      logo.style.setProperty('--lx', +I.logoX || 0); logo.style.setProperty('--ly', +I.logoY || 0); logo.style.setProperty('--ls', +I.logoSize || 100);
      [].forEach.call(logo.querySelectorAll('[data-l3d]'), function (h) { h.dataset.speed = +I.logoSpeed || 5; h.dataset.motion = I.logoMotion || 'spin'; });
    }
  });
  // Im Editor: Logo im Fernseher mit der Maus verschieben
  if (PREVIEW) {
    var drag = null, moved = false;
    logo.style.pointerEvents = 'auto';
    logo.addEventListener('pointerdown', function (e) {
      var pos = logo.querySelector('.lg-pos'); if (!pos || !pos.contains(e.target)) return;
      e.preventDefault(); e.stopPropagation(); moved = false;
      var r = logo.getBoundingClientRect(), st = getComputedStyle(logo);
      drag = { x: e.clientX, y: e.clientY, lx: +st.getPropertyValue('--lx') || 0, ly: +st.getPropertyValue('--ly') || 0, w: r.width, h: r.height, el: pos };
      logo.setPointerCapture(e.pointerId); logo.classList.add('dragging');
    });
    logo.addEventListener('pointermove', function (e) {
      if (!drag) return; moved = true;
      var pw = drag.el.offsetWidth || 1, ph = drag.el.offsetHeight || 1;
      var nx = Math.max(-45, Math.min(45, drag.lx + (e.clientX - drag.x) / pw * 100)), ny = Math.max(-45, Math.min(45, drag.ly + (e.clientY - drag.y) / ph * 100));
      logo.style.setProperty('--lx', nx); logo.style.setProperty('--ly', ny);
      parent.postMessage({ type: 'jr-intro-logo', x: nx, y: ny }, '*');
    });
    logo.addEventListener('pointerup', function (e) {
      if (!drag) return; logo.classList.remove('dragging');
      parent.postMessage({ type: 'jr-intro-logo', x: +getComputedStyle(logo).getPropertyValue('--lx') || 0, y: +getComputedStyle(logo).getPropertyValue('--ly') || 0, done: true }, '*');
      drag = null;
    });
    logo.addEventListener('click', function (e) { e.stopPropagation(); });
  }
})();
