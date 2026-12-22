/* Decoración navideña y de Año Nuevo (se carga solo cuando la versión navideña está encendida).
   Esferas y piñatas colgando, luces, ramas con flores de pascua, gorros de Viejito Pascuero en los sellos,
   cuenta regresiva a Navidad y a Año Nuevo, copos de nieve y fuegos artificiales en la portada. */
(function () {
  'use strict';
  if (window.__nvDecor) return; // evita que se duplique si el script se ejecuta dos veces
  window.__nvDecor = true;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var uid = 0;

  /* ───────── Hora de Chile ───────── */
  function santiago() {
    var o = { y: 0, m: 0, d: 0, h: 0, mi: 0, s: 0 };
    try {
      new Intl.DateTimeFormat('en-US', { timeZone: 'America/Santiago', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })
        .formatToParts(new Date()).forEach(function (p) {
          if (p.type === 'year') o.y = +p.value; else if (p.type === 'month') o.m = +p.value; else if (p.type === 'day') o.d = +p.value;
          else if (p.type === 'hour') o.h = +p.value; else if (p.type === 'minute') o.mi = +p.value; else if (p.type === 'second') o.s = +p.value;
        });
    } catch (e) { var n = new Date(); o = { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate(), h: n.getHours(), mi: n.getMinutes(), s: n.getSeconds() }; }
    return o;
  }
  var t0 = santiago();
  var newYear = t0.m === 12 ? t0.y + 1 : t0.y; // el año que viene (o el que acaba de empezar en enero)
  var isDec = t0.m === 12, isJan = t0.m === 1;
  var day = t0.d;
  var nochevieja = isDec && day >= 30 || isJan && day <= 1; // lo más festivo de Año Nuevo

  /* ───────── Dibujos SVG ───────── */
  function svg(w, h, inner, cls) {
    return '<svg class="' + cls + '" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }
  function ball(c1, c2, deco) {
    var id = 'nb' + (uid++), d = '';
    if (deco === 'stripes') d = '<path d="M5 33 Q22 42 39 33 M4 40 Q22 49 40 40 M6 47 Q22 56 38 47" stroke="rgba(255,255,255,.55)" stroke-width="2.6" fill="none"/>';
    else if (deco === 'dots') d = '<g fill="rgba(255,255,255,.55)"><circle cx="14" cy="36" r="2.5"/><circle cx="30" cy="36" r="2.5"/><circle cx="22" cy="44" r="2.5"/><circle cx="14" cy="52" r="2.5"/><circle cx="30" cy="52" r="2.5"/></g>';
    else if (deco === 'band') d = '<rect x="0" y="36" width="44" height="9" fill="rgba(255,255,255,.28)"/><path d="M0 40.5h44" stroke="#e8b84a" stroke-width="2"/>';
    return svg(44, 64,
      '<defs><radialGradient id="' + id + '" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient>' +
      '<clipPath id="c' + id + '"><circle cx="22" cy="42" r="20"/></clipPath></defs>' +
      '<rect x="17" y="7" width="10" height="9" rx="2" fill="#e8b84a"/><rect x="14.5" y="14" width="15" height="5" rx="1.5" fill="#c9962b"/>' +
      '<circle cx="22" cy="42" r="20" fill="url(#' + id + ')"/><g clip-path="url(#c' + id + ')">' + d + '</g>' +
      '<ellipse cx="14.5" cy="32" rx="4.6" ry="8" transform="rotate(25 14.5 32)" fill="rgba(255,255,255,.42)"/>', 'nv-o');
  }
  function pinata() {
    var cx = 36, cy = 38, R = 31, r = 12.5, cols = ['#c8102e', '#1f8a4c', '#e8b84a', '#c8102e', '#1f8a4c', '#e8b84a', '#f3ead3'], s = '', i, k;
    function p(a, rad) { return (cx + Math.cos(a) * rad).toFixed(1) + ',' + (cy + Math.sin(a) * rad).toFixed(1); }
    for (i = 0; i < 7; i++) {
      var a0 = (i * 2 - 1) * Math.PI / 7 - Math.PI / 2, a1 = i * 2 * Math.PI / 7 - Math.PI / 2, a2 = (i * 2 + 1) * Math.PI / 7 - Math.PI / 2;
      s += '<polygon points="' + p(a0, r) + ' ' + p(a1, R) + ' ' + p(a2, r) + ' ' + cx + ',' + cy + '" fill="' + cols[i] + '" stroke="rgba(0,0,0,.28)" stroke-width=".8" stroke-linejoin="round"/>';
      s += '<line x1="' + p(a1, R * .55).split(',')[0] + '" y1="' + p(a1, R * .55).split(',')[1] + '" x2="' + p(a1, R * .9).split(',')[0] + '" y2="' + p(a1, R * .9).split(',')[1] + '" stroke="rgba(255,255,255,.55)" stroke-width="1.4" stroke-linecap="round"/>';
    }
    var tails = '';
    var tc = ['#c8102e', '#e8b84a', '#1f8a4c', '#e8b84a', '#c8102e'];
    for (k = 0; k < 5; k++) tails += '<path d="M' + (22 + k * 7) + ' 66 l3 0 l-1.5 16 z" fill="' + tc[k] + '"/>';
    return svg(72, 84, '<rect x="33" y="2" width="6" height="7" rx="1.5" fill="#e8b84a"/>' + s +
      '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="#e8b84a" stroke="rgba(0,0,0,.25)" stroke-width=".8"/><circle cx="' + (cx - 2.5) + '" cy="' + (cy - 2.5) + '" r="3" fill="rgba(255,255,255,.65)"/>' + tails, 'nv-o');
  }
  function star() {
    var id = 'ns' + (uid++), pts = '', i;
    for (i = 0; i < 10; i++) { var a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? 11 : 26; pts += (30 + Math.cos(a) * rr).toFixed(1) + ',' + (32 + Math.sin(a) * rr).toFixed(1) + ' '; }
    return svg(60, 64, '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".5" stop-color="#e8b84a"/><stop offset="1" stop-color="#b9861f"/></linearGradient></defs>' +
      '<rect x="27" y="2" width="6" height="6" rx="1.5" fill="#c9962b"/><polygon points="' + pts + '" fill="url(#' + id + ')" stroke="#b9861f" stroke-width="1" stroke-linejoin="round"/>', 'nv-o');
  }
  function bell() {
    return svg(44, 60, '<defs><linearGradient id="nbl' + (uid++) + '" x1="0" x2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".55" stop-color="#e8b84a"/><stop offset="1" stop-color="#a87a17"/></linearGradient></defs>' +
      '<path d="M22 6c-9 0-14 8-14 17 0 8-3 12-6 16h40c-3-4-6-8-6-16 0-9-5-17-14-17z" fill="url(#nbl' + (uid - 1) + ')" stroke="#a87a17" stroke-width="1"/>' +
      '<circle cx="22" cy="46" r="5.4" fill="#c9962b"/><path d="M14 18c1-4 4-7 8-8" stroke="rgba(255,255,255,.7)" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<path d="M16 6c2-3 10-3 12 0" stroke="#c8102e" stroke-width="3" fill="none" stroke-linecap="round"/>', 'nv-o');
  }
  function poinsettia(size) {
    var s = '', i;
    for (i = 0; i < 6; i++) s += '<ellipse cx="40" cy="20" rx="11" ry="21" transform="rotate(' + (i * 60 + 30) + ' 40 40)" fill="#8a0f23"/>';
    for (i = 0; i < 6; i++) s += '<ellipse cx="40" cy="21" rx="9.5" ry="19" transform="rotate(' + (i * 60) + ' 40 40)" fill="#d0142f"/><path d="M40 12v20" stroke="rgba(255,255,255,.22)" stroke-width="1.2" transform="rotate(' + (i * 60) + ' 40 40)"/>';
    s += '<circle cx="40" cy="40" r="7" fill="#e8b84a"/><g fill="#a87a17"><circle cx="37" cy="38" r="1.6"/><circle cx="43" cy="37" r="1.6"/><circle cx="40" cy="43" r="1.6"/><circle cx="36" cy="43" r="1.2"/><circle cx="44" cy="43" r="1.2"/></g>';
    return svg(80, 80, s, 'nv-pn" style="width:' + size + 'px;height:' + size + 'px');
  }
  function hat() {
    return svg(132, 104,
      '<path d="M12 84C14 36 52 8 96 26c18 8 24 26 22 58z" fill="#c8102e"/>' +
      '<path d="M12 84C14 50 40 22 78 20c-26 10-42 34-44 64z" fill="#e0213c"/>' +
      '<path d="M96 26c18 8 24 26 22 58h-14c2-26-2-44-8-58z" fill="#9c0c22"/>' +
      '<rect x="4" y="74" width="122" height="26" rx="13" fill="#fff"/><rect x="4" y="74" width="122" height="26" rx="13" fill="none" stroke="rgba(0,0,0,.12)"/>' +
      '<circle cx="100" cy="24" r="13" fill="#fff"/><circle cx="96" cy="20" r="4" fill="rgba(0,0,0,.07)"/>', 'nv-hat-svg');
  }
  function branch() { // rama de pino con bayas, campanas y flor de pascua
    var s = '', t, i, x0 = 8, y0 = 84, x1 = 196, y1 = 30;
    for (t = 0.04, i = 0; t < 1; t += 0.052, i++) {
      var px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * 10;
      var len = 30 * (1 - t * 0.55), c = i % 2 ? '#1f7a43' : '#2c9a57';
      [-52, 52].forEach(function (ang) {
        var a = (-16 + ang) * Math.PI / 180;
        s += '<line x1="' + px.toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + (px + Math.cos(a) * len).toFixed(1) + '" y2="' + (py + Math.sin(a) * len).toFixed(1) + '" stroke="' + c + '" stroke-width="5.2" stroke-linecap="round"/>';
      });
    }
    s += '<path d="M6 86Q100 70 198 28" stroke="#5a3a22" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    [[70, 58], [118, 46], [160, 36]].forEach(function (b) { s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="4.6" fill="#d0142f"/><circle cx="' + (b[0] - 1.4) + '" cy="' + (b[1] - 1.4) + '" r="1.5" fill="rgba(255,255,255,.7)"/>'; });
    s += '<g transform="translate(92 60) scale(.42)"><path d="M22 6c-9 0-14 8-14 17 0 8-3 12-6 16h40c-3-4-6-8-6-16 0-9-5-17-14-17z" fill="#e8b84a"/><circle cx="22" cy="46" r="5.4" fill="#c9962b"/></g>';
    return svg(206, 100, s, 'nv-br-svg');
  }
  var COLORS = [['#ff5a6e', '#a30d25', 'stripes'], ['#4fd08a', '#12683a', 'dots'], ['#ffe49a', '#c9962b', 'band'], ['#ff5a6e', '#a30d25', 'band'], ['#f6f9fc', '#98a7b8', 'stripes'], ['#4fd08a', '#12683a', 'stripes'], ['#ffe49a', '#c9962b', 'dots']];
  function ornament(kind, i) {
    var c = COLORS[i % COLORS.length];
    if (kind === 'pinata') return pinata();
    if (kind === 'star') return star();
    if (kind === 'bell') return bell();
    return ball(c[0], c[1], c[2]);
  }

  /* ───────── Esferas y piñatas colgando ───────── */
  function hang(host, top, specs) {
    var box = document.createElement('div');
    box.className = 'nv-hang';
    if (top) box.style.top = top;
    box.setAttribute('aria-hidden', 'true');
    var html = '';
    specs.forEach(function (sp, i) {
      html += '<div class="nv-h' + (sp.d ? ' nv-d' : '') + '" style="' + (sp.l != null ? 'left:' + sp.l + '%' : 'right:' + sp.r + '%') + ';--len:' + sp.len + 'px;--t:' + (4 + (i % 4) * .7).toFixed(1) + 's;--dl:-' + (i * 0.9).toFixed(1) + 's;--sc:' + (sp.s || 1) + '">' +
        '<i class="nv-str"></i>' + ornament(sp.k, sp.c != null ? sp.c : i) + '</div>';
    });
    box.innerHTML = html;
    host.classList.add('nv-host');
    host.insertBefore(box, host.firstChild);
  }

  function build() {
    var hero = document.querySelector('.hero');
    var main = document.getElementById('contenido');
    if (!hero || !main) return;

    /* — Estilos con dibujos incrustados (luces) — */
    var wire = '<path d="M0 6Q30 22 60 6T120 6" fill="none" stroke="#2c2018" stroke-width="2.2"/>';
    function bulb(x, y, c) {
      return '<g transform="translate(' + x + ' ' + y + ')"><circle r="11" fill="' + c + '" opacity=".28"/><rect x="-2.4" y="-5" width="4.8" height="5" rx="1" fill="#4a3a2a"/><ellipse cy="4" rx="4.4" ry="6.2" fill="' + c + '"/><ellipse cx="-1.4" cy="2" rx="1.2" ry="2" fill="rgba(255,255,255,.75)"/></g>';
    }
    var A = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40" viewBox="0 0 120 40">' + wire + bulb(30, 15, '#ff4d5e') + bulb(90, 15, '#4fe08c') + '</svg>';
    var B = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40" viewBox="0 0 120 40">' + bulb(0, 6, '#ffd35a') + bulb(60, 6, '#ffd35a') + bulb(120, 6, '#ffd35a') + '</svg>';
    var st = document.createElement('style');
    st.textContent = '.nv-lights__a{background-image:url("data:image/svg+xml,' + encodeURIComponent(A) + '")}.nv-lights__b{background-image:url("data:image/svg+xml,' + encodeURIComponent(B) + '")}';
    document.head.appendChild(st);

    function lights(host, top) {
      var d = document.createElement('div');
      d.className = 'nv-lights'; d.setAttribute('aria-hidden', 'true');
      if (top) d.style.top = top;
      d.innerHTML = '<i class="nv-lights__a"></i><i class="nv-lights__b"></i>';
      host.classList.add('nv-host');
      host.insertBefore(d, host.firstChild);
    }

    /* — Portada: esferas, piñatas y luces — */
    hang(hero, 'calc(var(--header-h) + 34px)', [
      { l: 1.5, len: 58, k: 'ball', c: 0 }, { l: 44, len: 40, k: 'bell', d: 1, s: .8 }, { l: 51, len: 24, k: 'ball', c: 2, d: 1, s: .7 },
      { r: 1.5, len: 66, k: 'ball', c: 1 }, { r: 5.5, len: 40, k: 'pinata', s: .8 }
    ]);

    /* — Resto de secciones — */
    var spec = {
      '.section--fusion': [{ l: 1.5, len: 50, k: 'ball', c: 3, d: 1 }, { l: 5.5, len: 90, k: 'bell', d: 1 }, { r: 1.5, len: 56, k: 'ball', c: 1, d: 1 }, { r: 5.5, len: 100, k: 'star', d: 1 }],
      '.section--steps': [{ l: 1.5, len: 44, k: 'ball', c: 0 }, { l: 6, len: 86, k: 'pinata', d: 1 }, { r: 1.5, len: 52, k: 'ball', c: 2 }, { r: 6, len: 92, k: 'bell', d: 1 }],
      '.section--location': [{ l: 1.5, len: 54, k: 'ball', c: 4 }, { l: 6.5, len: 96, k: 'star', d: 1 }, { r: 1.5, len: 48, k: 'ball', c: 5 }, { r: 6.5, len: 88, k: 'ball', c: 6, d: 1 }],
      '.section--hours': [{ l: 1.5, len: 50, k: 'ball', c: 1 }, { l: 6, len: 92, k: 'pinata', d: 1 }, { r: 1.5, len: 56, k: 'ball', c: 3 }, { r: 6, len: 98, k: 'bell', d: 1 }],
      '.section--cta': [{ l: 2, len: 60, k: 'ball', c: 2 }, { l: 7.5, len: 110, k: 'star' }, { r: 2, len: 66, k: 'ball', c: 0 }, { r: 7.5, len: 104, k: 'pinata' }]
    };
    Object.keys(spec).forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el) hang(el, '0', spec[sel]);
    });
    ['.section--steps', '.section--hours', '.section--location'].forEach(function (sel) {
      var el = document.querySelector(sel); if (el) lights(el, '0');
    });
    var footer = document.querySelector('.site-footer');
    if (footer) lights(footer, '0');

    /* — Ramas de pino con flor de pascua en las esquinas — */
    function branches(host, cls) {
      ['l', 'r'].forEach(function (side) {
        var b = document.createElement('div');
        b.className = 'nv-br nv-br--' + side + ' ' + (cls || ''); b.setAttribute('aria-hidden', 'true');
        b.innerHTML = branch() + '<span class="nv-pn-wrap">' + poinsettia(54) + '</span>';
        host.classList.add('nv-host'); host.appendChild(b);
      });
    }
    branches(hero, 'nv-br--bottom');
    var cta = document.querySelector('.section--cta'); if (cta) branches(cta, 'nv-br--bottom');

    /* — Gorros de Viejito Pascuero en los sellos — */
    var stage = document.querySelector('.hero__stage');
    if (stage) {
      var h1 = document.createElement('span'); h1.className = 'nv-hat nv-hat--l'; h1.setAttribute('aria-hidden', 'true'); h1.innerHTML = hat();
      var h2 = document.createElement('span'); h2.className = 'nv-hat nv-hat--r'; h2.setAttribute('aria-hidden', 'true'); h2.innerHTML = hat();
      stage.appendChild(h1); stage.appendChild(h2);
    }

    /* — Saludo — */
    var pill = document.querySelector('.nav-pill');
    if (pill) {
      var txt = 'Felices Fiestas';
      if (isDec && day <= 24) txt = 'Feliz Navidad';
      else if (isDec && day === 25) txt = 'Feliz Navidad';
      else if (isDec && day >= 26 && day <= 30) txt = 'Próspero ' + newYear;
      else if (isDec && day === 31 || isJan && day === 1) txt = 'Feliz Año Nuevo ' + newYear;
      else if (isJan && day === 6) txt = 'Feliz Día de Reyes';
      else if (isJan) txt = 'Feliz ' + newYear;
      pill.innerHTML = '<span class="nv-pill__i nv-pill__i--a" aria-hidden="true"></span><span class="nv-pill__t">' + txt + '</span><span class="nv-pill__i nv-pill__i--b" aria-hidden="true"></span>';
    }

    /* — Cuenta regresiva — */
    var cd = document.createElement('div');
    cd.className = 'nv-count'; cd.setAttribute('role', 'group'); cd.setAttribute('aria-label', 'Cuenta regresiva a Navidad y Año Nuevo');
    cd.innerHTML =
      '<div class="nv-count__in">' +
      '<div class="nv-count__chip nv-count__chip--nav"><span class="nv-count__ico" aria-hidden="true">🎄</span><span class="nv-count__lab">Navidad</span><strong class="nv-count__val" id="nvNav">—</strong></div>' +
      '<div class="nv-count__sep" aria-hidden="true"></div>' +
      '<div class="nv-count__chip nv-count__chip--ny"><span class="nv-count__ico" aria-hidden="true">🎆</span><span class="nv-count__lab">Año Nuevo ' + newYear + '</span><strong class="nv-count__val" id="nvNy">—</strong></div>' +
      '</div>';
    var marquee = document.querySelector('.marquee');
    if (marquee) marquee.parentNode.insertBefore(cd, marquee); else hero.parentNode.insertBefore(cd, hero.nextSibling);
    var elNav = cd.querySelector('#nvNav'), elNy = cd.querySelector('#nvNy');
    function pad(n) { return n < 10 ? '0' + n : '' + n; }
    function tick() {
      var n = santiago();
      var cur = Date.UTC(n.y, n.m - 1, n.d, n.h, n.mi, n.s);
      var ny = Date.UTC(newYear, 0, 1, 0, 0, 0);
      var nav = Date.UTC(n.y, 11, 25, 0, 0, 0);
      var navEnd = Date.UTC(n.y, 11, 26, 0, 0, 0);
      var navTxt;
      if (n.m === 12 && n.d === 25) navTxt = '¡Hoy es Navidad!';
      else if (n.m === 12 && n.d === 24) navTxt = '¡Hoy es Nochebuena!';
      else if (cur < nav) { var dd = Math.ceil((nav - cur) / 864e5); navTxt = 'faltan ' + dd + (dd === 1 ? ' día' : ' días'); }
      else navTxt = '¡Felices fiestas!';
      elNav.textContent = navTxt;
      var diff = ny - cur;
      if (diff > 0 && n.m === 12) {
        var dh = Math.floor(diff / 36e5), dd2 = Math.floor(dh / 24), hh = dh % 24, mm = Math.floor(diff / 6e4) % 60, ss = Math.floor(diff / 1e3) % 60;
        elNy.textContent = (n.d === 31 ? '¡Hoy es Nochevieja! ' : '') + (dd2 > 0 ? dd2 + ' d ' : '') + pad(hh) + ':' + pad(mm) + ':' + pad(ss);
      } else if (n.m === 1 && n.d === 1) elNy.textContent = '¡Feliz Año Nuevo!';
      else elNy.textContent = '¡Que sea un gran año!';
      if (n.m === 1) { cd.classList.add('nv-count--ny'); if (n.d > 1) elNav.textContent = '¡Felices fiestas!'; }
    }
    tick();
    var timer = setInterval(tick, 1000);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { clearInterval(timer); } else { tick(); timer = setInterval(tick, 1000); }
    });

    /* — Pie de página: deseo — */
    var fb = document.querySelector('.footer-brand');
    if (fb && !fb.querySelector('.nv-wish')) {
      var w = document.createElement('div'); w.className = 'nv-wish';
      w.innerHTML = '<span class="nv-wish__ico" aria-hidden="true">🎄</span>' +
        '<span class="nv-wish__txt"><small>Felices Fiestas</small><strong>y un próspero <em>' + newYear + '</em></strong></span>' +
        '<span class="nv-wish__ico" aria-hidden="true">🥂</span>';
      fb.appendChild(w);
    }

    /* — Copos de nieve por toda la página — */
    if (!reduce) {
      var fl = document.createElement('div'); fl.className = 'nv-flakes'; fl.setAttribute('aria-hidden', 'true');
      var count = window.innerWidth < 700 ? 9 : 16, fh = '', i;
      for (i = 0; i < count; i++) {
        var sz = 9 + (i * 7) % 14, left = (i * 61 + 7) % 100, dur = 11 + (i * 5) % 9, del = -((i * 3.7) % 16), sw = 18 + (i * 11) % 34;
        fh += '<span style="left:' + left + '%;font-size:' + sz + 'px;animation-duration:' + dur + 's,' + (3 + i % 4) + 's;animation-delay:' + del + 's,' + (-i) + 's;--sw:' + sw + 'px;opacity:' + (0.35 + (i % 5) * 0.1).toFixed(2) + '">' + (i % 3 === 0 ? '✦' : '❄') + '</span>';
      }
      fl.innerHTML = fh; document.body.appendChild(fl);
      fireworks(hero);
    }
  }

  /* ───────── Fuegos artificiales en la portada ───────── */
  function fireworks(hero) {
    var cv = document.createElement('canvas');
    cv.className = 'nv-fw'; cv.setAttribute('aria-hidden', 'true');
    hero.appendChild(cv);
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var rockets = [], parts = [], running = false, last = 0, nextShot = 600, inView = true;
    var PAL = [['#ffd35a', '#ffb52e'], ['#ff5a6e', '#ff9aa6'], ['#5cf0a0', '#c8ffe0'], ['#ffffff', '#cfe3ff'], ['#ffe9a6', '#ffd35a'], ['#ff7ae0', '#ffc2f0']];
    var festive = nochevieja;
    function size() {
      var r = hero.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function shoot() {
      var x = W * (0.12 + Math.random() * 0.76), ty = H * (0.14 + Math.random() * 0.3);
      rockets.push({ x: x, y: H + 4, tx: x + (Math.random() - .5) * 60, ty: ty, vy: -(5.2 + Math.random() * 1.6), pal: PAL[(Math.random() * PAL.length) | 0] });
    }
    function burst(x, y, pal) {
      var n = (window.innerWidth < 700 ? 30 : 46) + ((Math.random() * 14) | 0), i, ring = Math.random() < 0.35;
      for (i = 0; i < n; i++) {
        var a = (i / n) * Math.PI * 2 + Math.random() * 0.1, sp = ring ? 2.3 : 0.9 + Math.random() * 2.7;
        parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, dec: 0.011 + Math.random() * 0.012, c: pal[(Math.random() * 2) | 0], r: 1.3 + Math.random() * 1.2 });
      }
    }
    function frame(ts) {
      if (!running) return;
      var dt = Math.min(40, ts - last) / 16.67; last = ts;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      nextShot -= dt * 16.67;
      if (nextShot <= 0) { shoot(); if (festive && Math.random() < 0.5) shoot(); nextShot = festive ? 650 + Math.random() * 700 : 2300 + Math.random() * 2200; }
      var i;
      for (i = rockets.length - 1; i >= 0; i--) {
        var r = rockets[i]; r.y += r.vy * dt; r.x += (r.tx - r.x) * 0.02 * dt; r.vy *= 0.992;
        ctx.fillStyle = r.pal[1]; ctx.beginPath(); ctx.arc(r.x, r.y, 1.6, 0, 6.283); ctx.fill();
        if (r.y <= r.ty || r.vy > -1.2) { burst(r.x, r.y, r.pal); rockets.splice(i, 1); }
      }
      for (i = parts.length - 1; i >= 0; i--) {
        var p = parts[i]; p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.028 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= p.dec * dt;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.5 + p.life * 0.5), 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }
    function start() { if (running || document.hidden || !inView) return; running = true; last = performance.now(); requestAnimationFrame(frame); }
    function stop() { running = false; }
    size();
    window.addEventListener('resize', function () { size(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { inView = e[0].isIntersecting; if (inView) start(); else stop(); }, { threshold: 0.05 }).observe(hero);
    }
    start();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
