(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Language: English by default, Portuguese on request ---------- */

  var PT = {
    skip: 'Pular para o conteúdo',
    clock: 'tempo',
    clock2: 'tempo',
    escape: 'escape',
    escape2: 'escape',
    'lg-open': 'O que esses números significam',
    'lg-r0': 'A página abre a 34 raios: uns 430 milhões de km, quase três vezes a distância da Terra ao Sol.',
    'lg-t0': 'Abre em 0,985: um relógio aqui atrasa uns 21 minutos por dia.',
    'lg-v0': 'Abre em 0,171 c: uns 51 mil km por segundo.',
    'lg-h0': 'Abre em 1,46 × 10⁻¹⁴ K: uns duzentos trilhões de vezes mais frio que os 2,7 K do espaço vazio.',
    'lg-r': 'Distância até o centro, em raios de Schwarzschild. Um raio, rₛ = 2GM/c², é o horizonte de eventos: a borda de onde nada volta. Para um buraco com a massa de Sagitário A*, no centro da nossa galáxia, isso dá uns 12,7 milhões de km.',
    'lg-t': 'A velocidade de um relógio parado aqui, comparada com a de um relógio distante: √(1 − rₛ/r). No horizonte ele para.',
    'lg-v': 'A velocidade necessária para sair daqui, como fração da velocidade da luz: √(rₛ/r). No horizonte ela é exatamente c. É por isso que nada escapa.',
    'lg-h': 'Um buraco negro não é perfeitamente negro: ele brilha à temperatura T = ħc³ / (8πGMk). Com a massa de Sagitário A*, isso dá 1,4 × 10⁻¹⁴ K visto de longe. Parado mais perto do horizonte, você mede mais, T / √(1 − rₛ/r), sem limite. Deixado em paz por uns 10⁸⁷ anos, o buraco encolheria, esquentaria e terminaria num clarão.',
    motion: 'Movimento',
    on: 'ligado',
    off: 'desligado',
    eyebrow: 'Caio Consoli, Cascavel, Brasil',
    h1: 'Nada escapa.',
    lede: 'A luz não escapa de um buraco negro. Eu queria que os bugs tivessem o mesmo problema.',
    cue: 'Role para cair',
    l1: 'O trabalho',
    h2a: 'Eu procuro o lugar onde as coisas quebram.',
    p2a: 'Todo sistema tem uma borda que ele mesmo não conhece. Eu vou atrás dela, com paciência, antes que alguém chegue lá. Parte dessa busca é feita à mão. Cada vez mais, por agentes que eu ensino a procurar do jeito que eu procuro.',
    l2: 'Quem',
    h2b: 'Caio Consoli. Curioso por profissão.',
    p2b: 'Testador de ofício e construtor por temperamento, trabalhando de Cascavel, no sul do Brasil, com gente de qualquer lugar.',
    l3: 'Em órbita',
    h2c: 'O primeiro já saiu.',
    prod1w: 'Um plugin do Claude Code que testa a branch que você tem aberta, contra o app na sua própria máquina, e diz quais bugs são seus.',
    prod2: 'Próximo',
    prod2w: 'Em observação.',
    l4: 'A pergunta',
    h2d: 'O que acontece depois do horizonte de eventos?',
    p2d: 'É a pergunta que eu mais gostaria de ver respondida. Nada que o atravessou voltou para contar. Até que algo volte, eu fico com mistérios menores: por que as coisas quebram, e onde.',
    l5: 'Horizonte de eventos',
    h2e: 'Daqui a luz não volta. E-mail volta.',
    owner: 'A yDkay é a empresa. Caio Consoli é o que há dentro.',
    'f-company': 'Empresa',
    'f-where': 'Sede',
    'f-place': 'Cascavel, Paraná, Brasil',
    'f-contact': 'Contato',
    newtab: '(abre em nova aba)'
  };
  var EN = {};
  var nodes = document.querySelectorAll('[data-i18n]');
  Array.prototype.forEach.call(nodes, function (el) { EN[el.dataset.i18n] = el.textContent; });
  EN.on = 'on';
  EN.off = 'off';

  var lang = 'en';
  var langBtn = $('lang');

  function t(key) { return (lang === 'pt' ? PT : EN)[key] || EN[key] || key; }

  function setLang(next) {
    lang = next;
    root.lang = next === 'pt' ? 'pt-BR' : 'en';
    Array.prototype.forEach.call(nodes, function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    langBtn.textContent = next === 'pt' ? 'EN' : 'PT';
    langBtn.setAttribute('lang', next === 'pt' ? 'en' : 'pt');
    langBtn.setAttribute('aria-label', next === 'pt' ? 'EN, view in English' : 'PT, ver em português');
    document.title = next === 'pt' ? 'yDkay · Nada escapa' : 'yDkay · Nothing escapes';
    renderMotionLabel();
    readoutKey = ''; lastP = -1; // numbers use a comma in Portuguese
    if (typeof paint === 'function' && scrimEl) paint(performance.now(), false);
    try { localStorage.setItem('lang', next); } catch (e) {}
  }

  langBtn.addEventListener('click', function () { setLang(lang === 'pt' ? 'en' : 'pt'); });

  /* ---------- Motion: follows the system setting, the visitor can override ---------- */

  var reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var motionBtn = $('motion');
  var stored = null;
  try { stored = localStorage.getItem('motion'); } catch (e) {}
  var motion = stored ? stored === 'on' : !reduceQuery.matches;

  function renderMotionLabel() {
    $('motion-state').textContent = motion ? t('on') : t('off');
    motionBtn.setAttribute('aria-pressed', motion ? 'true' : 'false');
  }

  function applyMotion() {
    root.classList.toggle('motion', motion);
    renderMotionLabel();
    if (motion) revealAll(false); else revealAll(true);
    restartSky();
  }

  motionBtn.addEventListener('click', function () {
    motion = !motion;
    try { localStorage.setItem('motion', motion ? 'on' : 'off'); } catch (e) {}
    applyMotion();
  });

  reduceQuery.addEventListener && reduceQuery.addEventListener('change', function (e) {
    var s = null;
    try { s = localStorage.getItem('motion'); } catch (err) {}
    if (!s) { motion = !e.matches; applyMotion(); }
  });

  /* ---------- Reveal on scroll ---------- */

  var reveals = document.querySelectorAll('.reveal');
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  // Starts a little before the text enters the screen, so it is already
  // readable when someone scrolls fast.
  }, { rootMargin: '0px 0px 10% 0px', threshold: 0 }) : null;

  function revealAll(show) {
    Array.prototype.forEach.call(reveals, function (el) {
      if (show || !io) { el.classList.add('in'); return; }
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.1) el.classList.add('in');
      else io.observe(el);
    });
  }

  /* ---------- The email escapes (the letters' animation is in styles.css) ---------- */

  var mail = document.querySelector('.mail');
  if (mail && mail.textContent) {
    var address = mail.textContent;
    var n = address.length;
    // Seconds from the first letter to the last. Each letter waits in
    // proportion to the square root of its position, so the gaps start long
    // and shorten: the first letters crawl out, the rest follow quickly.
    var SPREAD = 1.2;
    var letters = document.createElement('span');
    letters.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < n; i++) {
      var ch = document.createElement('span');
      ch.className = 'ch';
      ch.textContent = address.charAt(i);
      ch.style.setProperty('--d', (SPREAD * Math.sqrt(i / Math.max(1, n - 1))).toFixed(3) + 's');
      letters.appendChild(ch);
    }
    mail.setAttribute('aria-label', address); // screen readers get the address whole
    mail.textContent = '';
    mail.appendChild(letters);
    mail.style.setProperty('--line', (SPREAD + 0.6).toFixed(2) + 's');
    mail.classList.add('split');
    // Once the last letter lands, the address goes back to plain text, so
    // the letters keep the font's spacing between them.
    letters.lastChild.addEventListener('animationend', function () {
      letters.textContent = address;
    });
    // Starts once the whole address is on screen, clear of the bottom edge.
    var escapeIo = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
      if (!entries.some(function (en) { return en.isIntersecting; })) return;
      mail.classList.add('out');
      escapeIo.disconnect();
    }, { rootMargin: '0px 0px -12% 0px', threshold: 1 }) : null;
    if (escapeIo) escapeIo.observe(mail); else mail.classList.add('out');
  }

  /* ---------- The fall: scroll position becomes distance to the horizon ---------- */

  var contact = $('contact');
  var rVal = $('r-val');
  var tVal = $('t-val');
  var vVal = $('v-val');
  var hFin = $('h-fin'), hVal = $('h-val'), hExp = $('h-exp'), hInf = $('h-inf');

  // Hawking temperature of a hole with the mass of Sagittarius A*
  // (4.297 million Suns), in kelvin: T = hbar c^3 / (8 pi G M k).
  var HAWKING = 1.054571817e-34 * Math.pow(299792458, 3) /
    (8 * Math.PI * 6.6743e-11 * 4.297e6 * 1.98847e30 * 1.380649e-23);
  var canvas = $('bh');
  var bh = null;
  try {
    bh = new window.BlackHole(canvas);
    root.classList.add('webgl');
  } catch (e) {
    bh = null;
    root.classList.add('nogl'); // show the CSS black hole instead
  }

  // The fall ends on the horizon itself (1 rs). The camera stops a hair
  // outside it, because there is nothing to draw from the horizon.
  var FAR = 34, NEAR = 1, CAMERA_MIN = 1.04;
  var mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  var raf = 0, start = performance.now(), lastFrame = 0, staticTime = 18;

  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function smooth(a, b, x) { var k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); }

  function progress() {
    var end = contact.offsetTop;
    return end > 0 ? clamp(window.scrollY / end, 0, 1) : 0;
  }

  // Slow approach through the sections, then the plunge at the horizon.
  // The camera stays outside the disk (15 rs wide) until the plunge.
  var MID = 17, KNEE = 0.82;
  function distanceAt(p) {
    if (p <= KNEE) return FAR * Math.pow(MID / FAR, p / KNEE);
    var k = (p - KNEE) / (1 - KNEE);
    return MID * Math.pow(NEAR / MID, k * k);
  }

  // Where the hole sits. Desktop: large, on the right, cut by the edge of
  // the page. Phones: in the upper right, with the text below.
  // The same query the stylesheet uses for the stacked layout.
  var stacked = window.matchMedia('(max-width: 760px), (max-aspect-ratio: 1/1)');

  function layout(p, moving) {
    var w = window.innerWidth, h = window.innerHeight;
    var aspect = w / h;
    var phone = stacked.matches;
    var centre = moving ? smooth(0.84, 0.99, p) : 0; // drift to the middle for the plunge
    var s = { shiftX: 0, shiftY: 0, scrim: 0, lens: 1 };
    if (phone) {
      s.shiftX = aspect * 0.2 * (1 - centre);
      s.shiftY = 0.25 * (1 - centre);
      s.lens = 0.62;
      s.scrim = moving ? 1 - centre : 1;
    } else {
      s.shiftX = aspect * 0.27 * (1 - centre);
      s.shiftY = 0.03 * (1 - centre);
      s.scrim = moving ? (0.8 + 0.2 * smooth(0, 0.14, p)) * (1 - centre) : 1;
    }
    return s;
  }

  var readoutKey = '';
  function updateReadout(dist) {
    // Schwarzschild, in units of rs: a clock held at r runs at sqrt(1 - 1/r)
    // of the far-away rate, and the escape speed is sqrt(1/r) of c.
    var rate = Math.sqrt(Math.max(0, 1 - 1 / dist));
    var endless = rate < 1e-4;
    // What someone holding still at r measures: the far-away temperature
    // divided by the clock rate. It has no limit at the horizon.
    var parts = endless ? ['', ''] : (HAWKING / rate).toExponential(2).split('e');
    var texts = [
      dist.toFixed(dist < 10 ? 2 : 1),
      rate.toFixed(3),
      Math.sqrt(Math.min(1, 1 / dist)).toFixed(3),
      parts[0]
    ].map(function (x) { return lang === 'pt' ? x.replace('.', ',') : x; });
    var key = texts.join('|') + parts[1];
    if (key === readoutKey) return; // nothing changed since the last frame
    readoutKey = key;
    rVal.textContent = texts[0];
    tVal.textContent = texts[1];
    vVal.textContent = texts[2];
    hFin.hidden = endless;
    hInf.hidden = !endless;
    if (!endless) {
      hVal.textContent = texts[3];
      hExp.textContent = parts[1].replace('-', '\u2212').replace('+', '');
    }
  }

  function state(now) {
    var p = progress();
    var moving = motion;
    // With motion off the page holds its opening frame, and the numbers
    // stay at the opening values the legend describes.
    var dist = moving ? distanceAt(p) : distanceAt(0);
    var L = layout(p, moving);
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;
    var time = moving ? (now - start) / 1000 : staticTime;
    // How big the shadow looks, as a share of the screen height. It grows
    // slowly through the sections; past the knee the lens stops compensating
    // and the fall takes over.
    var q = moving ? Math.min(p, KNEE) : 0;
    var size = (0.285 + 0.1 * smooth(0, KNEE, q)) * L.lens;
    var zoom = size * distanceAt(q) / 2.6;
    var close = moving ? smooth(0.1, KNEE, p) : 0;
    return {
      time: time,
      dist: dist,
      camDist: Math.max(dist, CAMERA_MIN),
      still: !moving,
      tilt: (moving ? 0.085 + 0.09 * close : 0.09) + (moving ? mouse.y * 0.02 : 0),
      yaw: moving ? 0.5 + 0.9 * p + time * 0.006 + mouse.x * 0.06 : 0.5,
      roll: -0.32 * (moving ? 1 - 0.35 * smooth(0.5, 0.95, p) : 1),
      shiftX: L.shiftX,
      shiftY: L.shiftY,
      zoom: zoom,
      expo: 1.1 - 0.2 * close,
      scrim: L.scrim,
      p: p
    };
  }

  var scrimEl = document.querySelector('.scrim');
  var lastP = -1, lastScrim = '', crossed = false;

  // drawSky: false when only the overlay and readout need updating.
  function paint(now, drawSky) {
    var s = state(now);
    var past = s.p >= 1;
    var wasPast = lastP >= 1;
    // Past the horizon the screen is black: nothing to update twice.
    if (past && wasPast && motion) return;
    lastP = s.p;
    // On the horizon the numbers reach their limits; styles.css marks it.
    var cross = past && motion;
    if (cross !== crossed) { crossed = cross; root.classList.toggle('crossed', cross); }
    var sc = s.scrim.toFixed(3);
    if (sc !== lastScrim) { scrimEl.style.setProperty('--scrim', sc); lastScrim = sc; }
    updateReadout(s.dist);
    // The first frame past the horizon is still drawn (it is black), so a
    // jump straight to the end, with the End key or a fast fling, does not
    // leave an earlier view of the hole on screen.
    if (bh && drawSky && (!past || !wasPast)) {
      try {
        bh.draw(s);
      } catch (e) {
        bh = null; // a failed draw means no more WebGL: show the CSS hole
        root.classList.remove('webgl');
        root.classList.add('nogl');
      }
    }
  }

  function loop(now) {
    raf = requestAnimationFrame(loop);
    // About 30 frames a second is plenty for a slow-turning disk.
    if (now - lastFrame < 30) return;
    if (bh && lastFrame) bh.adapt(now - lastFrame);
    lastFrame = now;
    paint(now, true);
  }

  function restartSky() {
    cancelAnimationFrame(raf);
    raf = 0;
    lastFrame = 0;
    lastP = -1;
    if (motion && !document.hidden) raf = requestAnimationFrame(loop);
    else paint(performance.now(), true);
  }

  // In still mode the sky is one frame: scrolling only moves the overlay.
  var pending = false;
  function stillUpdate(drawSky) {
    if (motion || pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; paint(performance.now(), drawSky); });
  }

  window.addEventListener('scroll', function () { stillUpdate(false); }, { passive: true });
  window.addEventListener('resize', function () {
    if (bh) bh.dirty = true;
    if (motion) paint(performance.now(), true); else stillUpdate(true);
  });
  document.addEventListener('visibilitychange', restartSky);
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    mouse.tx = e.clientX / window.innerWidth - 0.5;
    mouse.ty = e.clientY / window.innerHeight - 0.5;
  }, { passive: true });

  if (canvas) {
    // If the GPU drops the context, fall back to the CSS black hole for good;
    // the loop keeps the overlay and readout working.
    canvas.addEventListener('webglcontextlost', function () {
      root.classList.remove('webgl');
      root.classList.add('nogl');
      bh = null;
    });
  }

  /* ---------- Legend for the numbers in the header ---------- */

  var readout = $('readout'), legend = $('legend');
  function setLegend(open) {
    legend.hidden = !open;
    readout.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  readout.addEventListener('click', function () { setLegend(legend.hidden); });
  var telemetry = readout.parentNode;
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || legend.hidden) return;
    var inside = telemetry.contains(document.activeElement);
    setLegend(false);
    if (inside) readout.focus();
  });
  // Tabbing away closes it, so it never covers what has focus.
  telemetry.addEventListener('focusout', function (e) {
    if (!legend.hidden && e.relatedTarget && !telemetry.contains(e.relatedTarget)) setLegend(false);
  });
  document.addEventListener('click', function (e) {
    if (!legend.hidden && !legend.contains(e.target) && !readout.contains(e.target)) setLegend(false);
  });

  $('year').textContent = String(new Date().getFullYear());

  var savedLang = null;
  try { savedLang = localStorage.getItem('lang'); } catch (e) {}
  if (savedLang === 'pt') setLang('pt');
  applyMotion();
})();
