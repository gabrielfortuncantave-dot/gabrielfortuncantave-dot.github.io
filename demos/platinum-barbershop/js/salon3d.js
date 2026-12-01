// Visite 3D du salon : couloir, miroirs en arche (vrais reflets), fauteuils, cadres photo.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Reflector } from 'three/addons/objects/Reflector.js';

const root = document.documentElement;
const walk = document.getElementById('walk');
const pin = walk.querySelector('.walk-pin');
const canvas = document.getElementById('scene3d');
const small = matchMedia('(max-width: 760px)').matches;

function canvasTex(w, h, draw, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry); t.anisotropy = 8;
  return t;
}
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const tone = (r, g, b, k) => `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`;

function archPath(target, cx, y0, w, h) {
  const r = w / 2;
  target.moveTo(cx - r, y0);
  target.lineTo(cx - r, y0 + h - r);
  target.absarc(cx, y0 + h - r, r, Math.PI, 0, true);
  target.lineTo(cx + r, y0);
  target.lineTo(cx - r, y0);
  return target;
}

function start() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const NOIR = 0x090909;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(NOIR);
  scene.fog = new THREE.Fog(NOIR, 5.5, 19.5);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.3;

  const camera = new THREE.PerspectiveCamera(small ? 70 : 52, 1, 0.1, 60);
  camera.rotation.order = 'YXZ';

  const loader = new THREE.TextureLoader();
  const photo = (src) => { const t = loader.load(src); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

  // ---------- matières
  const chrome = new THREE.MeshStandardMaterial({ color: 0xe6e8ec, metalness: 1, roughness: 0.13, envMapIntensity: 5.5 });
  const cuir = new THREE.MeshStandardMaterial({ color: 0x0d0d0e, metalness: 0, roughness: 0.42, envMapIntensity: 2.2 });
  const noirMat = new THREE.MeshStandardMaterial({ color: 0x101010, roughness: 0.6 });
  const mur = new THREE.MeshStandardMaterial({ color: 0xe9e0cc, roughness: 0.93 });

  const solTex = canvasTex(512, 1024, (g, w, h) => {
    const n = 8, pw = w / n;
    for (let i = 0; i < n; i++) {
      let y = -rnd() * 300;
      while (y < h) {
        const len = 300 + rnd() * 360, k = 0.955 + rnd() * 0.09;
        g.fillStyle = tone(172, 150, 124, k); g.fillRect(i * pw, y, pw, len);
        g.fillStyle = 'rgba(60,45,30,.32)'; g.fillRect(i * pw, y, pw, 2);
        y += len;
      }
      g.fillStyle = 'rgba(60,45,30,.36)'; g.fillRect(i * pw, 0, 2, h);
    }
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(80,60,40,${rnd() * 0.07})`; g.fillRect(rnd() * w, rnd() * h, 1.5, 30 + rnd() * 90); }
  }, 3, 9);
  const cheneTex = canvasTex(512, 512, (g, w, h) => {
    const n = 4, pw = w / n;
    for (let i = 0; i < n; i++) {
      g.fillStyle = tone(178, 142, 102, 0.9 + rnd() * 0.2); g.fillRect(i * pw, 0, pw, h);
      g.fillStyle = 'rgba(40,26,14,.75)'; g.fillRect(i * pw, 0, 3, h);
    }
    for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(70,45,22,${rnd() * 0.09})`; g.fillRect(rnd() * w, rnd() * h, 1.2, 40 + rnd() * 140); }
  }, 11, 1);
  const lattesTex = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#2a1e14'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) { g.fillStyle = tone(190, 154, 112, 0.9 + rnd() * 0.18); g.fillRect(i * 32 + 4, 0, 24, h); }
  }, 7, 1);
  const lueurTex = canvasTex(128, 128, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    r.addColorStop(0, 'rgba(255,246,222,1)'); r.addColorStop(0.25, 'rgba(255,240,205,.45)'); r.addColorStop(1, 'rgba(255,240,205,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });
  const ombreTex = canvasTex(128, 128, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    r.addColorStop(0, 'rgba(0,0,0,.62)'); r.addColorStop(0.6, 'rgba(0,0,0,.28)'); r.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });

  // ---------- la pièce (couloir le long de -Z)
  const Z0 = 8, Z1 = -17, LONG = Z0 - Z1, ZC = (Z0 + Z1) / 2, DEMI = 2.2, HAUT = 3;

  const sol = new THREE.Mesh(new THREE.PlaneGeometry(DEMI * 2, LONG).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: solTex, roughness: 0.34, envMapIntensity: 1.6 }));
  sol.position.set(0, 0, ZC); scene.add(sol);

  const plafond = new THREE.Mesh(new THREE.PlaneGeometry(DEMI * 2, LONG).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x060606 }));
  plafond.position.set(0, HAUT, ZC); scene.add(plafond);

  const murDroit = new THREE.Mesh(new THREE.PlaneGeometry(LONG, HAUT).rotateY(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: cheneTex, roughness: 0.7, envMapIntensity: 0.5 }));
  murDroit.position.set(DEMI, HAUT / 2, ZC); scene.add(murDroit);

  // mur gauche percé d'arches + un seul miroir derrière
  const MZ = [2, -1, -4, -7, -10, -13], MW = 1.05, MH = 1.78, MY = 0.9;
  const forme = new THREE.Shape();
  forme.moveTo(-Z0, 0); forme.lineTo(-Z1, 0); forme.lineTo(-Z1, HAUT); forme.lineTo(-Z0, HAUT); forme.lineTo(-Z0, 0);
  const murGauche = new THREE.Mesh(new THREE.ShapeGeometry(forme, 28).rotateY(Math.PI / 2), mur);
  murGauche.position.x = -DEMI; scene.add(murGauche);

  const miroir = new Reflector(new THREE.ShapeGeometry(MZ.map((z) => archPath(new THREE.Shape(), -z, MY, MW, MH)), 28), {
    textureWidth: small ? 1024 : 2048, textureHeight: small ? 1024 : 1152, color: 0xb4b8bb, clipBias: 0.003,
  });
  miroir.rotation.y = Math.PI / 2; miroir.position.set(-DEMI + 0.003, 0, 0); scene.add(miroir);

  const haloTex = canvasTex(256, 400, (g, w, h) => {
    g.strokeStyle = 'rgba(255,247,226,.95)'; g.lineWidth = 9; g.shadowColor = 'rgba(255,244,214,1)'; g.shadowBlur = 38;
    const cx = w / 2, r = 70, top = 80, bas = 330;
    for (let k = 0; k < 2; k++) { g.beginPath(); g.moveTo(cx - r, bas); g.lineTo(cx - r, top + r); g.arc(cx, top + r, r, Math.PI, 0); g.lineTo(cx + r, bas); g.closePath(); g.stroke(); }
  });
  haloTex.wrapS = haloTex.wrapT = THREE.ClampToEdgeWrapping;

  const liseréForme = archPath(new THREE.Shape(), 0, MY - 0.04, MW + 0.085, MH + 0.082);
  liseréForme.holes.push(archPath(new THREE.Path(), 0, MY, MW, MH));
  const liseréGeo = new THREE.ShapeGeometry(liseréForme, 28).rotateY(Math.PI / 2);
  const tabletteGeo = new THREE.BoxGeometry(0.3, 0.09, 1.2);
  const haloGeo = new THREE.PlaneGeometry(MW * 256 / 140, (MH) * 400 / 250).rotateY(Math.PI / 2);
  const miroirs = MZ.map((z) => {
    const ring = new THREE.Mesh(liseréGeo, new THREE.MeshBasicMaterial({ color: 0x111111, toneMapped: false }));
    ring.position.set(-DEMI + 0.006, 0, z); scene.add(ring);
    const halo = new THREE.Mesh(haloGeo, new THREE.MeshBasicMaterial({ map: haloTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    halo.position.set(-DEMI + 0.012, MY + MH / 2 + 0.035, z); scene.add(halo);
    const tab = new THREE.Mesh(tabletteGeo, noirMat); tab.position.set(-DEMI + 0.15, MY - 0.14, z); scene.add(tab);
    return { ring, halo };
  });

  // cadres photo sur le mur en chêne
  const photos = (canvas.dataset.photos || '').split('|').filter(Boolean);
  const cadreGeo = new THREE.BoxGeometry(0.05, 1.86, 1.16), photoGeo = new THREE.PlaneGeometry(1.05, 1.75).rotateY(-Math.PI / 2);
  const appliqueGeo = new THREE.BoxGeometry(0.1, 0.035, 0.7);
  photos.forEach((src, i) => {
    const z = 0.5 - 3 * i;
    const cadre = new THREE.Mesh(cadreGeo, noirMat); cadre.position.set(DEMI - 0.03, 1.55, z); scene.add(cadre);
    const img = new THREE.Mesh(photoGeo, new THREE.MeshBasicMaterial({ map: photo(src), color: 0xe4e0d8 }));
    img.position.set(DEMI - 0.062, 1.55, z); scene.add(img);
    const app = new THREE.Mesh(appliqueGeo, new THREE.MeshBasicMaterial({ color: 0xfff3d6, toneMapped: false }));
    app.position.set(DEMI - 0.12, 2.56, z); scene.add(app);
  });

  // fond : enseigne et comptoir en lattes
  const fond = new THREE.Mesh(new THREE.PlaneGeometry(DEMI * 2, HAUT), mur); fond.position.set(0, HAUT / 2, Z1); scene.add(fond);
  const dos = new THREE.Mesh(new THREE.PlaneGeometry(DEMI * 2, HAUT).rotateY(Math.PI), new THREE.MeshBasicMaterial({ color: 0x0b0b0b })); dos.position.set(0, HAUT / 2, Z0); scene.add(dos);
  const bandeau = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.86, 0.06), new THREE.MeshStandardMaterial({ color: 0x0c0c0c, roughness: 0.35 }));
  bandeau.position.set(0, 2.02, Z1 + 0.04); scene.add(bandeau);
  if (canvas.dataset.logo) {
    const lt = photo(canvas.dataset.logo);
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6 * 129 / 640), new THREE.MeshBasicMaterial({ map: lt, transparent: true, toneMapped: false, fog: false }));
    logo.position.set(0, 2.02, Z1 + 0.08); scene.add(logo);
  }
  const comptoir = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.05, 0.6), new THREE.MeshStandardMaterial({ map: lattesTex, roughness: 0.6 }));
  comptoir.position.set(0, 0.525, Z1 + 1.1); scene.add(comptoir);
  const plateau = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.05, 0.7), noirMat); plateau.position.set(0, 1.075, Z1 + 1.1); scene.add(plateau);

  // spots au plafond + flaques de lumière
  const spotMat = new THREE.SpriteMaterial({ map: lueurTex, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, transparent: true });
  const flaqueMat = new THREE.MeshBasicMaterial({ map: lueurTex, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false });
  const flaqueGeo = new THREE.PlaneGeometry(2.4, 2.4).rotateX(-Math.PI / 2);
  for (let z = 6.5; z > Z1; z -= 1.5) {
    [-0.75, 0.95].forEach((x, k) => {
      const s = new THREE.Sprite(spotMat); s.scale.setScalar(0.26); s.position.set(x, HAUT - 0.06, z + k * 0.75); scene.add(s);
    });
    const f = new THREE.Mesh(flaqueGeo, flaqueMat); f.position.set(0.1, 0.004, z); scene.add(f);
  }
  scene.add(new THREE.HemisphereLight(0xfff3dc, 0x3c3128, 0.24));
  [4, 0, -4, -8, -12, -15.5].forEach((z) => { const l = new THREE.PointLight(0xffefd2, 4.2, 10, 2); l.position.set(0.2, 2.7, z); scene.add(l); });

  // ---------- fauteuil de barbier
  const G = {
    socle: new THREE.CylinderGeometry(0.3, 0.36, 0.05, 48), dome: new THREE.CylinderGeometry(0.1, 0.22, 0.09, 40),
    fut: new THREE.CylinderGeometry(0.055, 0.055, 0.36, 24), cadre: new THREE.BoxGeometry(0.6, 0.035, 0.58),
    assise: new RoundedBoxGeometry(0.56, 0.13, 0.56, 5, 0.05), dossier: new RoundedBoxGeometry(0.52, 0.64, 0.11, 5, 0.05),
    dosChrome: new RoundedBoxGeometry(0.56, 0.66, 0.03, 3, 0.012), tete: new RoundedBoxGeometry(0.27, 0.16, 0.1, 4, 0.045),
    tige: new THREE.CylinderGeometry(0.011, 0.011, 0.2, 10), accoudoir: new RoundedBoxGeometry(0.085, 0.05, 0.42, 4, 0.022),
    flasque: new RoundedBoxGeometry(0.03, 0.2, 0.36, 3, 0.012), barre: new THREE.CylinderGeometry(0.014, 0.014, 0.34, 10),
    repose: new THREE.BoxGeometry(0.42, 0.025, 0.17), mollet: new RoundedBoxGeometry(0.4, 0.2, 0.06, 4, 0.025),
  };
  function fauteuil() {
    const g = new THREE.Group();
    const add = (geo, mat, x, y, z, rx = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.x = rx; g.add(m); return m; };
    add(G.socle, chrome, 0, 0.025, 0); add(G.dome, chrome, 0, 0.095, 0); add(G.fut, chrome, 0, 0.31, 0);
    add(G.cadre, chrome, 0, 0.5, 0); add(G.assise, cuir, 0, 0.575, 0);
    add(G.dosChrome, chrome, 0, 0.96, -0.335, -0.13); add(G.dossier, cuir, 0, 0.96, -0.28, -0.13);
    add(G.tete, cuir, 0, 1.4, -0.36, -0.1); add(G.tige, chrome, -0.07, 1.29, -0.36); add(G.tige, chrome, 0.07, 1.29, -0.36);
    [-1, 1].forEach((s) => { add(G.accoudoir, cuir, s * 0.31, 0.83, 0.0); add(G.flasque, chrome, s * 0.31, 0.7, -0.02); add(G.barre, chrome, s * 0.17, 0.33, 0.47, 0.95); });
    add(G.repose, chrome, 0, 0.215, 0.62, -0.3); add(G.mollet, cuir, 0, 0.42, 0.36, 0.3);
    const o = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: ombreTex, transparent: true, depthWrite: false }));
    o.position.y = 0.006; g.add(o);
    return g;
  }
  const fauteuils = MZ.map((z, i) => {
    const f = fauteuil(); f.position.set(-1.12, 0, z);
    f.userData = { base: -Math.PI / 2 + (rnd() - 0.5) * 0.5, vit: 0, tour: 0 };
    f.rotation.y = f.userData.base; scene.add(f); return f;
  });

  // ---------- interaction
  let mx = 0, my = 0, sx = 0, sy = 0, ps = window.__walkP || 0;
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    mx = (e.clientX / window.innerWidth) * 2 - 1; my = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const viser = (e) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(fauteuils, true)[0];
    if (!hit) return null;
    let o = hit.object; while (o.parent && !fauteuils.includes(o)) o = o.parent;
    return o;
  };
  pin.addEventListener('click', (e) => { if (e.target.closest('.stop,a,button')) return; const f = viser(e); if (f) f.userData.vit += 9; });
  let dernier = 0;
  pin.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || performance.now() - dernier < 120) return; dernier = performance.now();
    pin.style.cursor = (!e.target.closest('.stop,a,button') && viser(e)) ? 'pointer' : '';
  }, { passive: true });

  const cles = [[0, 0.1], [0.27, 0.5], [0.46, -0.5], [0.66, 0.5], [0.84, -0.5], [1, 0]];
  const lacet = (t) => {
    for (let i = 0; i < cles.length - 1; i++) {
      const a = cles[i], b = cles[i + 1];
      if (t <= b[0]) { const k = Math.max(0, (t - a[0]) / (b[0] - a[0])), s = k * k * (3 - 2 * k); return a[1] + (b[1] - a[1]) * s; }
    }
    return 0;
  };
  const allumage = (t) => (t < 0 ? 0 : t < 0.07 ? 1 : t < 0.15 ? 0.12 : t < 0.28 ? 0.9 : t < 0.34 ? 0.35 : 1);

  const timer = new THREE.Timer(); timer.connect(document);
  let pret = false;
  function frame() {
    timer.update();
    const dt = Math.min(timer.getDelta(), 0.05), t = timer.getElapsed();
    ps += ((window.__walkP || 0) - ps) * Math.min(1, dt * 4.2);
    const tx = small ? Math.sin(t * 0.35) * 0.35 : mx, ty = small ? 0 : my;
    sx += (tx - sx) * Math.min(1, dt * 3.5); sy += (ty - sy) * Math.min(1, dt * 3.5);
    camera.position.set(0.5 - 0.12 * Math.sin(ps * Math.PI), 1.56, 6 - 17.2 * ps);
    camera.rotation.y = lacet(ps) * (small ? 0.8 : 1) - sx * 0.17;
    camera.rotation.x = -0.045 - sy * 0.07;

    miroirs.forEach((m, i) => {
      const k = allumage(t - (0.55 + i * 0.2));
      m.ring.material.color.setRGB(0.05 + 0.95 * k, 0.05 + 0.92 * k, 0.05 + 0.83 * k);
      m.halo.material.opacity = k;
    });
    fauteuils.forEach((f) => {
      const u = f.userData, d = camera.position.z - f.position.z;
      const w = 1 - THREE.MathUtils.smoothstep(d, 3.2, 6.2);
      u.tour += u.vit * dt; u.vit *= Math.exp(-1.9 * dt);
      if (Math.abs(u.vit) < 0.6) u.tour += (Math.round(u.tour / (Math.PI * 2)) * Math.PI * 2 - u.tour) * Math.min(1, dt * 2.5);
      const cible = u.base + w * (-0.42 - u.base) + u.tour;
      f.rotation.y += (cible - f.rotation.y) * Math.min(1, dt * 5);
    });
    renderer.render(scene, camera);
    if (!pret) { pret = true; root.classList.add('pret3d'); }
  }

  const taille = () => {
    const w = pin.clientWidth, h = pin.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 70 : 52; camera.updateProjectionMatrix();
  };
  new ResizeObserver(taille).observe(pin); taille();
  new IntersectionObserver((en) => renderer.setAnimationLoop(en[0].isIntersecting ? frame : null)).observe(walk);
  window.__salon3d = { scene, camera, renderer };
}

if (!root.classList.contains('no3d')) {
  try { start(); } catch (err) { console.warn('3D indisponible', err); root.classList.add('no3d'); }
}
