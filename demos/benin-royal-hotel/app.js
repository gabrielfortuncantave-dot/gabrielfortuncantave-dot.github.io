/* Bénin Royal Hôtel, mock-up v2: shared chrome + 3D interactions (no library) */
(function () {
  var BOOK = 'https://www.beninroyalhotel.com/fr/reservations';
  var WA = 'https://wa.me/22965898989?text=Bonjour%20le%20B%C3%A9nin%20Royal%20H%C3%B4tel%2C%20je%20souhaite%20r%C3%A9server%20une%20chambre.';
  var TEL = '+229 01 65 89 89 89', TEL_HREF = 'tel:+2290165898989';
  var page = document.body.getAttribute('data-page');
  var home = page === 'index' ? '' : 'index.html';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- header / footer ---------- */
  var NAV = [['#adresse', 'L’adresse'], ['#immeuble', 'L’immeuble'], ['#residences', 'Chambres & suites'], ['#visite', 'Visite 360°'], ['#tables', 'Tables'], ['#evenements', 'Événements']];
  var isPitch = page === 'vigie' || page === 'services';
  var demo = page === 'services'
    ? '<div class="demo-bar"><span>Proposition préparée par <strong>Gabriel Fortun</strong>, fondateur de Vigie, pour le Bénin Royal Hôtel.</span><a href="index.html">Voir la maquette du site →</a></div>'
    : page === 'vigie'
    ? '<div class="demo-bar"><span>Proposition préparée par <strong>Gabriel Fortun</strong>, fondateur de Vigie.</span><a href="services.html">← Tout ce que Vigie peut faire pour vous</a></div>'
    : '<div class="demo-bar"><span>Maquette de démonstration réalisée par <strong>Gabriel Fortun</strong>. Ce n’est pas le site officiel du Bénin Royal Hôtel.</span><a href="services.html">Le site n’est qu’un début : tout ce que Vigie peut faire pour vous →</a></div>';
  var header = demo +
    '<header class="head">' +
      '<a class="brand" href="index.html" aria-label="Bénin Royal Hôtel, accueil"><img src="img/logo.png" alt="Bénin Royal Hôtel" width="640" height="189"></a>' +
      '<nav class="nav" aria-label="Navigation principale">' + NAV.map(function (n) { return '<a href="' + home + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<div class="head-actions">' + (isPitch ? '' : '<a class="head-tel" href="' + TEL_HREF + '">' + TEL + '</a>') +
        (isPitch ? '<a class="btn btn-gold" href="#parler">En parler 15 minutes</a>' : '<a class="btn btn-gold" href="' + BOOK + '" target="_blank" rel="noopener">Réserver</a>') + '</div>' +
      '<button class="burger" aria-label="Ouvrir le menu" aria-expanded="false"><span></span><span></span></button>' +
    '</header>';
  var footer =
    '<div class="band"></div><footer class="foot"><div class="wrap"><div class="foot-grid">' +
      '<div><img src="img/logo.png" alt="Bénin Royal Hôtel" width="640" height="189" loading="lazy"><p>Premier hôtel quatre étoiles indépendant du Bénin. Piscine sur le toit, restaurant, bars et 9 espaces de réception au cœur de Cotonou.</p></div>' +
      '<div><h4>Découvrir</h4><ul>' + NAV.map(function (n) { return '<li><a href="' + home + n[0] + '">' + n[1] + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h4>Votre séjour</h4><ul><li>Réception ouverte 24h/24</li><li>Arrivée dès 15h</li><li>Départ avant 12h</li><li>Navette aéroport offerte</li><li>Petit-déjeuner buffet inclus</li></ul></div>' +
      '<div><h4>Nous joindre</h4><ul><li>Lot 398, Quartier Maro Militaire, Cotonou, Bénin</li><li>Réception : <a href="' + TEL_HREF + '">' + TEL + '</a></li><li>Commercial : <a href="tel:+2290165909099">+229 01 65 90 90 99</a></li><li><a href="mailto:resa@beninroyalhotel.com">resa@beninroyalhotel.com</a></li>' +
        '<li><a href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a> · <a href="https://www.instagram.com/beninroyalhotel/" target="_blank" rel="noopener">Instagram</a> · <a href="https://www.facebook.com/beninroyal" target="_blank" rel="noopener">Facebook</a></li></ul></div>' +
    '</div><div class="legal"><span>© ' + new Date().getFullYear() + ' Bénin Royal Hôtel. Maquette de démonstration.</span><span>Photos et vues 360° : Bénin Royal Hôtel.</span></div></div></footer>' +
    (isPitch ? '' : '<nav class="mbar" aria-label="Actions rapides"><a href="' + TEL_HREF + '">Appeler</a><a href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a><a href="' + BOOK + '" target="_blank" rel="noopener">Réserver</a></nav>');
  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);

  $$('[data-book]').forEach(function (a) { a.href = BOOK; a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-wa]').forEach(function (a) { a.href = WA; a.target = '_blank'; a.rel = 'noopener'; });

  var head = $('.head'), burger = $('.burger');
  var bg = $('[data-parallax]');
  function onScroll() {
    head.classList.toggle('scrolled', window.scrollY > 60);
    if (bg && !reduce && window.scrollY < 1200) bg.style.transform = 'translate3d(0,' + (window.scrollY * 0.18) + 'px,0) scale(' + (1 + window.scrollY * 0.00012) + ')';
  }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  function closeMenu() { head.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  burger.addEventListener('click', function () {
    var open = head.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('.nav a').forEach(function (a) { a.addEventListener('click', closeMenu); });

  /* ---------- reveal ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }) : null;
  $$('.rv').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });

  /* ---------- pointer-driven 3D scene (hero composition, phone card) ---------- */
  $$('[data-scene]').forEach(function (scene) {
    var target = $('[data-stage]', scene);
    if (!target || !fine || reduce) return;
    scene.addEventListener('pointermove', function (e) {
      var r = scene.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      target.style.setProperty('--ry', (x * 16).toFixed(2) + 'deg');
      target.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg');
    });
    scene.addEventListener('pointerleave', function () { target.style.setProperty('--ry', '0deg'); target.style.setProperty('--rx', '0deg'); });
  });

  /* ---------- tilt cards ---------- */
  if (fine && !reduce) $$('[data-tilt]').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--ty', ((x - 0.5) * 12).toFixed(2) + 'deg');
      c.style.setProperty('--tx', ((0.5 - y) * 10).toFixed(2) + 'deg');
      c.style.setProperty('--px', ((0.5 - x) * 18).toFixed(1) + 'px');
      c.style.setProperty('--py', ((0.5 - y) * 18).toFixed(1) + 'px');
      c.style.setProperty('--gx', (x * 100).toFixed(0) + '%');
      c.style.setProperty('--gy', (y * 100).toFixed(0) + '%');
    });
    c.addEventListener('pointerleave', function () { ['--tx', '--ty', '--px', '--py'].forEach(function (p) { c.style.removeProperty(p); }); });
  });

  /* ---------- building explorer ---------- */
  var tower = $('[data-tower-inner]');
  if (tower) {
    var LEVELS = [
      { id: 'toit', n: '5e étage', t: 'La piscine panoramique', img: 'pool', alt: 'La piscine sur le toit', p: 'La piscine domine la ville et le Bar IFE est juste au bord. Ouverte tous les jours de 8h à 20h, incluse pour les clients de l’hôtel.', f: ['Bar IFE de 12h à 22h', 'Pass journée 5 000 FCFA'] },
      { id: 'etages', n: 'Dans les étages', t: '65 chambres et suites', img: 'room-balcon', alt: 'Une chambre Privilège avec balcon', p: 'Six catégories, de 17 à 80 m². Toutes climatisées, avec Wi-Fi, minibar, coffre-fort et petit-déjeuner buffet inclus.', f: ['À partir de 75 500 FCFA', 'Suite Royale de 80 m²'] },
      { id: 'premier', n: '1er étage', t: 'Restaurant BEHANZIN', img: 'behanzin', alt: 'Le restaurant BEHANZIN', p: 'Cuisine béninoise et continentale, avec les produits des fermiers et des pêcheurs d’ici.', f: ['Plats de 3 500 à 12 500 FCFA', 'Petit-déjeuner dès 7h'] },
      { id: 'rdc', n: 'Rez-de-chaussée', t: 'Réception et Bar AKABA', img: 'lounge', alt: 'Le salon de la réception', p: 'Une réception ouverte jour et nuit, un salon sous le grand lustre, et le bar lounge AKABA autour du billard.', f: ['Réception 24h/24', 'AKABA de 17h à minuit'] },
      { id: 'events', n: 'Réceptions', t: '6 salles et 3 tentes royales', img: 'tente', alt: 'La tente royale', p: 'De 60 à 500 invités pour vos séminaires, mariages et galas, avec le matériel et le traiteur.', f: ['Salle Toffa : 300 places', 'Grande tente : 500 invités'] }
    ];
    var PLATES = [['events', 0, 'base'], ['rdc', 46, ''], ['premier', 92, ''], ['etages', 138, ''], ['etages', 184, ''], ['etages', 230, ''], ['toit', 276, 'roof']];
    var sides = '<span class="s s1"></span><span class="s s2"></span><span class="s s3"></span><span class="s s4"></span>';
    tower.innerHTML = PLATES.map(function (p) {
      return '<div class="floor ' + p[2] + '" data-level="' + p[0] + '" style="--z:' + p[1] + '">' + sides +
        '<span class="top">' + (p[0] === 'toit' ? '<img src="img/roof-top.webp" alt="">' : '<i></i>') + '</span></div>';
    }).join('');
    var list = $('[data-levels]'), detail = $('[data-level-detail]'), towerBox = $('[data-tower]');
    list.innerHTML = LEVELS.map(function (l) {
      return '<button type="button" class="level" role="tab" data-level="' + l.id + '"><span class="n">' + l.n + '</span><span class="t">' + l.t + '</span><span class="a" aria-hidden="true">→</span></button>';
    }).join('');
    var current = null;
    var setLevel = function (id) {
      if (id === current) return; current = id;
      var l = LEVELS.filter(function (x) { return x.id === id; })[0]; if (!l) return;
      $$('[data-level]').forEach(function (el) { var on = el.getAttribute('data-level') === id; el.classList.toggle('on', on); if (el.getAttribute('role') === 'tab') el.setAttribute('aria-selected', on ? 'true' : 'false'); });
      towerBox.classList.add('has-on');
      tower.style.setProperty('--spin', (LEVELS.indexOf(l) * 5 - 10) + 'deg');
      detail.innerHTML = '<div class="shot fade-swap"><img src="img/' + l.img + '.webp" alt="' + l.alt + '"></div><div class="fade-swap"><p>' + l.p + '</p><ul>' + l.f.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul></div>';
    };
    $$('[data-level]').forEach(function (el) {
      var id = el.getAttribute('data-level');
      el.addEventListener('click', function () { setLevel(id); });
      if (fine) el.addEventListener('pointerenter', function () { setLevel(id); });
      if (el.tagName === 'BUTTON') el.addEventListener('focus', function () { setLevel(id); });
    });
    setLevel('toit');
  }

  /* ---------- rooms coverflow ---------- */
  var flow = $('[data-flow]');
  if (flow) {
    var ROOMS = [
      { name: 'Chambre Privilège', img: 'room-privilege', m: '17 m²', bed: '1 lit king size', s: '75 500', d: '90 000', p: 'Lumineuse, calme et bien pensée. Un bureau pour travailler, un grand lit pour bien dormir, et une salle de bain privée avec produits d’accueil.', c: ['Bureau', 'TV satellite', 'Minibar', 'Coffre-fort'] },
      { name: 'Chambre Privilège avec balcon', img: 'room-balcon', m: '18 m²', bed: '1 lit king size', s: '96 000', d: '110 500', p: 'Le même confort, avec un balcon privé pour prendre l’air et un coin salon pour se poser après la journée.', c: ['Balcon privé', 'Coin salon', 'Minibar', 'Douche'] },
      { name: 'Chambre Prestige Jacuzzi', img: 'room-jacuzzi', m: '20 m²', bed: '1 lit king size', s: '86 000', d: '100 500', p: 'La chambre la plus réservée. Un jacuzzi privé dans la chambre et une salle de bain luxueuse, pour ne plus avoir envie de sortir.', c: ['Jacuzzi privé', 'La plus réservée', 'Thé et café', 'Bureau'] },
      { name: 'Suite Deluxe 1', img: 'suite-deluxe-1', m: '55 m²', bed: '1 lit king size', s: '145 000', d: '159 500', p: 'Une suite VIP avec un salon pour recevoir, des toilettes pour vos invités, une grande chambre, du parquet et une salle de bain haut de gamme.', c: ['Salon séparé', 'Toilettes invités', 'Parquet', 'Minibar'] },
      { name: 'Suite Deluxe 2', img: 'suite-deluxe-2', m: '70 m²', bed: '2 lits king size', s: '218 500', d: '233 000', p: 'Deux grandes chambres avec chacune sa salle de bain, un salon, une salle à manger et une kitchenette. Parfaite en famille ou pour un long séjour.', c: ['Deux chambres', 'Kitchenette', 'Salle à manger', 'Salon'] },
      { name: 'Suite Royale', img: 'suite-royale', m: '80 m²', bed: '2 lits king size', s: '259 000', d: '273 500', p: 'Un véritable appartement : un grand salon avec toilettes invités, deux grandes chambres avec salle de bain privée, une cuisine équipée et une salle à manger.', c: ['Appartement complet', 'Deux chambres', 'Cuisine équipée', 'Grand salon'] }
    ];
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    flow.innerHTML = ROOMS.map(function (r, i) {
      return '<div class="card3d" data-i="' + i + '"><img src="img/' + r.img + '.webp" alt="' + r.name + '" loading="lazy" draggable="false"><div class="cap"><i>' + pad(i + 1) + '</i><b>' + r.name + '</b><span>' + r.m + ' · ' + r.bed + '</span></div></div>';
    }).join('');
    var cards = $$('.card3d', flow), listing = $('[data-listing]'), count = $('[data-flow-count]'), active = -1;
    var go = function (i) {
      i = (i + ROOMS.length) % ROOMS.length; if (i === active) return; active = i;
      cards.forEach(function (c, k) {
        var d = k - i; if (d > ROOMS.length / 2) d -= ROOMS.length; if (d < -ROOMS.length / 2) d += ROOMS.length;
        var a = Math.abs(d);
        c.style.transform = 'translateX(' + (d * 62) + '%) translateZ(' + (-a * 300) + 'px) rotateY(' + (d * -34) + 'deg)';
        c.style.opacity = a > 2 ? 0 : 1; c.style.zIndex = 10 - a;
        c.style.filter = a ? 'brightness(' + (a === 1 ? 0.55 : 0.32) + ')' : 'none';
        c.style.pointerEvents = a > 2 ? 'none' : 'auto';
        c.setAttribute('aria-hidden', a ? 'true' : 'false');
      });
      var r = ROOMS[i];
      count.innerHTML = '<b>' + pad(i + 1) + '</b> / ' + pad(ROOMS.length);
      listing.innerHTML = '<div class="fade-swap"><h3>' + r.name + '</h3><p>' + r.p + '</p><ul class="chips">' + r.c.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
        '<dl class="sheet fade-swap"><div><dt>Surface</dt><dd>' + r.m + '</dd></div><div><dt>Couchage</dt><dd>' + r.bed + '</dd></div><div><dt>Une personne</dt><dd>' + r.s + ' FCFA</dd></div><div><dt>Deux personnes</dt><dd>' + r.d + ' FCFA</dd></div></dl>' +
        '<div class="fade-swap"><a class="btn btn-gold" href="' + BOOK + '" target="_blank" rel="noopener">Réserver</a><p class="small" style="margin-top:14px">Par nuit, petit-déjeuner<br>buffet inclus.</p></div>';
    };
    var sx = null, moved = false;
    flow.addEventListener('pointerdown', function (e) { sx = e.clientX; moved = false; });
    window.addEventListener('pointerup', function (e) {
      if (sx === null) return; var dx = e.clientX - sx; sx = null;
      if (Math.abs(dx) > 45) { moved = true; go(active + (dx < 0 ? 1 : -1)); }
    });
    cards.forEach(function (c) { c.addEventListener('click', function () { if (!moved) go(+c.getAttribute('data-i')); }); });
    $('[data-flow-prev]').addEventListener('click', function () { go(active - 1); });
    $('[data-flow-next]').addEventListener('click', function () { go(active + 1); });
    flow.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') go(active + 1); if (e.key === 'ArrowLeft') go(active - 1); });
    go(2);
  }

  /* ---------- 360° viewer: CSS 3D cube built from the hotel's own panoramas ---------- */
  var pano = $('[data-pano]');
  if (pano) {
    var SCENES = [
      { id: 'privilege', t: 'Chambre Privilège', yaw: 0 },
      { id: 'jacuzzi', t: 'Chambre Prestige Jacuzzi', yaw: 0 },
      { id: 'suite', t: 'Suite Deluxe 1, le salon', yaw: 0 },
      { id: 'piscine', t: 'La piscine sur le toit', yaw: 0 },
      { id: 'salle', t: 'Salle de conférence Ireti 2', yaw: 0 }
    ];
    var cam = $('[data-pano-cam]'), cube = $('[data-cube]'), faces = $$('div', cube), title = $('[data-pano-title]'), tabs = $('[data-pano-tabs]');
    var yaw = 0, pitch = 0, auto = !reduce, dragging = false, lx = 0, ly = 0, seen = false, loaded = {};
    var layout = function () {
      var h = pano.clientHeight, w = pano.clientWidth;
      var P = Math.max(h / 2 / Math.tan(35 * Math.PI / 180), w / 2 / Math.tan(52 * Math.PI / 180));
      pano.style.perspective = P + 'px'; cam.style.transform = 'translateZ(' + P + 'px)';
    };
    var paint = function () { cube.style.transform = 'rotateX(' + pitch.toFixed(2) + 'deg) rotateY(' + yaw.toFixed(2) + 'deg)'; };
    var show = function (i) {
      var s = SCENES[i];
      faces.forEach(function (f, k) { f.style.backgroundImage = 'url(img/360/' + s.id + '-' + k + '.webp)'; });
      title.textContent = s.t; yaw = s.yaw; pitch = 0; paint();
      $$('button', tabs).forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      loaded[i] = true;
    };
    tabs.innerHTML = SCENES.map(function (s, i) { return '<button type="button" data-s="' + i + '">' + s.t + '</button>'; }).join('');
    $$('button', tabs).forEach(function (b) { b.addEventListener('click', function () { show(+b.getAttribute('data-s')); }); });
    pano.addEventListener('pointerdown', function (e) { dragging = true; auto = false; lx = e.clientX; ly = e.clientY; pano.classList.add('dragging'); pano.setPointerCapture(e.pointerId); });
    pano.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      yaw -= (e.clientX - lx) * 0.16; pitch = Math.max(-55, Math.min(55, pitch + (e.clientY - ly) * 0.16));
      lx = e.clientX; ly = e.clientY; paint();
    });
    var end = function () { dragging = false; pano.classList.remove('dragging'); };
    pano.addEventListener('pointerup', end); pano.addEventListener('pointercancel', end);
    pano.tabIndex = 0;
    pano.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { yaw -= 8; auto = false; paint(); } if (e.key === 'ArrowRight') { yaw += 8; auto = false; paint(); }
    });
    window.addEventListener('resize', layout);
    var tick = function () { if (auto && seen && !dragging) { yaw += 0.05; paint(); } requestAnimationFrame(tick); };
    var startPano = function () { if (seen) return; seen = true; layout(); show(0); requestAnimationFrame(tick); };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { startPano(); o.disconnect(); } }, { rootMargin: '300px' }).observe(pano);
    } else startPano();
  }

  /* ---------- Vigie page: play the sample call when it scrolls into view ---------- */
  var msgs = $$('.msg');
  if (msgs.length) {
    var play = function () {
      msgs.forEach(function (m, i) { setTimeout(function () { m.classList.add('show'); }, reduce ? 0 : 500 + i * 1500); });
      var s = $('.summary'); if (s) setTimeout(function () { s.classList.add('show'); }, reduce ? 0 : 900 + msgs.length * 1500);
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { play(); o.disconnect(); } }, { threshold: 0.25 }).observe($('.msgs'));
    } else play();
  }
})();
