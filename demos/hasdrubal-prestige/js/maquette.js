// Maquette 3D stylisée du resort (three.js). Emplacements indicatifs, pas un plan à l'échelle.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const sceneEl = document.getElementById('scene');
const canvas = document.getElementById('toile');
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

try { demarrer(); } catch (e) { console.warn('Maquette 3D indisponible', e); sceneEl.classList.add('sans3d'); canvas.remove(); }

function demarrer() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xf2c9a0, 300, 1000);
  const camera = new THREE.PerspectiveCamera(36, 1, 2, 2400);
  const VUES = {
    ensemble: [[112, 82, 172], [0, 0, -4]],
    suites: [[-6, 44, 70], [26, 3, -14]],
    thalasso: [[-36, 30, 70], [-80, 3, 8]],
    piscines: [[6, 44, 74], [0, 0, 8]],
    plage: [[-58, 15, 104], [-4, 1, 46]],
    tables: [[70, 20, 60], [30, 2, 26]],
    tennis: [[132, 34, 66], [92, 0, 14]],
  };
  camera.position.set(...VUES.ensemble[0]);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(...VUES.ensemble[1]);
  controls.enableDamping = true; controls.dampingFactor = .06; controls.enablePan = false; controls.enableZoom = false;
  controls.minPolarAngle = .45; controls.maxPolarAngle = 1.46; controls.minDistance = 38; controls.maxDistance = 300;
  controls.autoRotate = !calme; controls.autoRotateSpeed = .28;
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointerdown', () => { controls.autoRotate = false; }, { passive: true });

  /* ---------- Matières ---------- */
  let graine = 7; const alea = () => { graine |= 0; graine = graine + 0x6D2B79F5 | 0; let t = Math.imul(graine ^ graine >>> 15, 1 | graine); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .92, ...o });
  const mSable = M(0xd3bd96), mPlage = M(0xf0e2c2), mPelouse = M(0x7c9a58), mPierre = M(0xf1e7d2), mToit = M(0xecdcba), mCreme = M(0xfaf2de),
    mBleu = M(0x3f8fd0, { roughness: .5, metalness: 0, flatShading: true, emissive: 0x14406e, emissiveIntensity: .35 }), mTronc = M(0x8d6e4d), mPalme = M(0x5d8646, { side: THREE.DoubleSide, roughness: .8 }),
    mBuisson = M(0x55793f), mPaille = M(0xd6b06a), mTransat = M(0xfbfaf6), mBois = M(0x6b4a33),
    mVerre = M(0xbfe6ee, { transparent: true, opacity: .55, roughness: .08, metalness: .3, side: THREE.DoubleSide, emissive: 0xffd9a0, emissiveIntensity: 0 }),
    mLampe = M(0xfff1d0, { emissive: 0xffc878, emissiveIntensity: 0 });

  const BAIE = 3.4, ETAGE = 3.2, facades = [];
  function toileFacade(emis) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
    g.fillStyle = emis ? '#000' : '#e8cd9c'; g.fillRect(0, 0, 512, 256);
    const allume = [1, 0, 1, 1, 0, 1, 1, 0];
    for (let f = 0; f < 2; f++) for (let b = 0; b < 4; b++) {
      const x = b * 128, y = f * 128, ax = x + 36, aw = 56, haut = y + 24, bas = y + 112;
      if (!emis) { g.fillStyle = 'rgba(120,82,38,.2)'; g.fillRect(x, y + 110, 128, 7); g.fillStyle = '#f6e7c4'; g.fillRect(x, y + 117, 128, 11); }
      g.beginPath(); g.moveTo(ax, bas); g.lineTo(ax, haut + aw / 2); g.arc(ax + aw / 2, haut + aw / 2, aw / 2, Math.PI, 0); g.lineTo(ax + aw, bas); g.closePath();
      g.fillStyle = emis ? (allume[f * 4 + b] ? '#ffc56e' : '#120c05') : '#4b3b31'; g.fill();
      if (!emis) { g.strokeStyle = '#fbf2da'; g.lineWidth = 4; g.stroke(); g.fillStyle = '#fbf2da'; g.fillRect(ax - 9, bas - 24, aw + 18, 3); for (let i = 0; i <= 6; i++) g.fillRect(ax - 9 + i * (aw + 15) / 6, bas - 24, 2, 24); }
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  }
  const texMur = toileFacade(false), texLum = toileFacade(true), cacheFacade = {};
  function matFacade(long, haut) {
    const rx = Math.max(1, Math.round(long / BAIE)) / 4, ry = Math.max(1, Math.round(haut / ETAGE)) / 2, k = rx + '|' + ry;
    if (cacheFacade[k]) return cacheFacade[k];
    const map = texMur.clone(), em = texLum.clone(); map.repeat.set(rx, ry); em.repeat.set(rx, ry); map.needsUpdate = em.needsUpdate = true;
    const m = new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: 0, roughness: .93 });
    facades.push(m); return cacheFacade[k] = m;
  }
  const ombre = o => { o.castShadow = true; o.receiveShadow = true; return o; };
  function bloc(w, h, d, x, z, rot = 0) {
    const g = new THREE.Group();
    const fa = matFacade(d, h), fb = matFacade(w, h);
    const corps = ombre(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [fa, fa, mToit, mToit, fb, fb])); corps.position.y = h / 2;
    const corniche = ombre(new THREE.Mesh(new THREE.BoxGeometry(w + .8, .5, d + .8), mCreme)); corniche.position.y = h + .25;
    g.add(corps, corniche); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); return g;
  }
  function pyramide(cote, h, x, y, z, parent = scene) { const m = ombre(new THREE.Mesh(new THREE.ConeGeometry(cote / Math.SQRT2, h, 4), mBleu)); m.rotation.y = Math.PI / 4; m.position.set(x, y + h / 2, z); parent.add(m); return m; }
  function dome(r, x, y, z, parent = scene) { const m = ombre(new THREE.Mesh(new THREE.SphereGeometry(r, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), mCreme)); m.position.set(x, y, z); parent.add(m); return m; }
  function plat(forme, y, mat, recoit = true) { const g = new THREE.ShapeGeometry(forme, 24); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, mat); m.position.y = y; m.receiveShadow = recoit; scene.add(m); return m; }
  function rectArrondi(x, z, w, d, r) { const s = new THREE.Shape(), x0 = x - w / 2, y0 = -z - d / 2; s.moveTo(x0 + r, y0); s.lineTo(x0 + w - r, y0); s.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r); s.lineTo(x0 + w, y0 + d - r); s.quadraticCurveTo(x0 + w, y0 + d, x0 + w - r, y0 + d); s.lineTo(x0 + r, y0 + d); s.quadraticCurveTo(x0, y0 + d, x0, y0 + d - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0); return s; }
  const rayonLagon = (a, s) => 1 + .17 * Math.sin(2 * a + s) + .1 * Math.sin(3 * a + s * 2.3) + .05 * Math.sin(5 * a + s * .7);
  function lagon(cx, cz, rx, rz, s, plus = 0) { const p = []; for (let i = 0; i < 96; i++) { const a = i / 96 * Math.PI * 2, r = rayonLagon(a, s); p.push(new THREE.Vector2(cx + Math.cos(a) * (rx * r + plus), -(cz + Math.sin(a) * (rz * r + plus)))); } return new THREE.Shape(p); }

  /* ---------- Ciel, mer, sols ---------- */
  const U = { uTime: { value: 0 }, uHaut: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uPeuProfond: { value: new THREE.Color() }, uProfond: { value: new THREE.Color() }, uSoleil: { value: new THREE.Color() }, uLum: { value: 1 }, uBassinA: { value: new THREE.Color(0x1492b4) }, uBassinB: { value: new THREE.Color(0x9cecee) }, uBassinLum: { value: 1 } };
  const ciel = new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uHaut: U.uHaut, uHorizon: U.uHorizon },
    vertexShader: 'varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform vec3 uHaut,uHorizon; varying vec3 vP; void main(){ float h=clamp(normalize(vP).y,0.,1.); gl_FragColor=vec4(mix(uHorizon,uHaut,pow(h,.55)),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
  scene.add(ciel);
  const vEau = 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }';
  const mer = new THREE.Mesh(new THREE.PlaneGeometry(3000, 1500), new THREE.ShaderMaterial({ uniforms: U, vertexShader: vEau, fragmentShader: `
    uniform float uTime,uLum; uniform vec3 uPeuProfond,uProfond,uHorizon,uSoleil; varying vec3 vW;
    void main(){
      float rive=vW.z-58.;
      vec3 c=mix(uPeuProfond,uProfond,smoothstep(0.,1.,clamp(rive/130.,0.,1.)));
      float v=sin(vW.x*.16+uTime*.55+sin(vW.z*.06)*2.)*.5+sin(vW.z*.38-uTime*.8+vW.x*.045)*.5;
      c+=v*.03;
      float e=pow(max(0.,sin(vW.x*1.25+uTime)*sin(vW.z*1.6-uTime*.7)),14.);
      c+=uSoleil*e*.22;
      float ecume=smoothstep(3.+sin(uTime*.6+vW.x*.13)*1.2,.2,rive);
      c=mix(c,vec3(1.),ecume*.7);
      c*=uLum;
      float loin=smoothstep(240.,900.,distance(vW.xz,cameraPosition.xz));
      c=mix(c,uHorizon,loin);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }));
  mer.rotation.x = -Math.PI / 2; mer.position.set(0, -.25, 56 + 750); scene.add(mer);
  const mBassin = new THREE.ShaderMaterial({ uniforms: U, vertexShader: vEau, fragmentShader: `
    uniform float uTime,uBassinLum; uniform vec3 uBassinA,uBassinB; varying vec3 vW;
    void main(){ vec2 p=vW.xz*.42; float t=uTime*.45, k=0.;
      for(int i=0;i<3;i++){ p+=vec2(sin(p.y*1.4+t),cos(p.x*1.2-t))*.55; k+=abs(sin(p.x)*cos(p.y)); }
      k=pow(clamp(k/3.,0.,1.),1.7);
      gl_FragColor=vec4(mix(uBassinA,uBassinB,k)*uBassinLum,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  const terre = new THREE.Mesh(new THREE.PlaneGeometry(3000, 1500), mSable); terre.rotation.x = -Math.PI / 2; terre.position.set(0, 0, 60 - 750); terre.receiveShadow = true; scene.add(terre);
  plat(rectArrondi(0, 48, 1200, 24, 0), .06, mPlage);
  plat(rectArrondi(0, 2, 214, 70, 16), .12, mPelouse);
  plat(rectArrondi(0, -90, 60, 46, 8), .12, mPelouse);
  plat(rectArrondi(0, 36.5, 220, 3.4, 1.2), .2, mPierre);            // promenade
  plat(rectArrondi(0, -8, 3.2, 62, 1), .2, mPierre);                 // allée centrale
  plat(rectArrondi(0, -92, 6, 56, 1), .2, mPierre);                  // allée d'arrivée

  // Lagon, bassins, passerelle
  const L = { cx: 0, cz: 9, rx: 36, rz: 14.5, s: 1.3 };
  plat(lagon(L.cx, L.cz, L.rx, L.rz, L.s, 2.6), .26, mPierre);
  plat(lagon(L.cx, L.cz, L.rx, L.rz, L.s), .36, mBassin, false);
  plat(lagon(-14, 8, 4.2, 3.4, 4, 0), .5, mPelouse);                 // îlot
  const passerelle = ombre(new THREE.Mesh(new THREE.BoxGeometry(3, .35, 34), mPierre)); passerelle.position.set(0, .95, 9); scene.add(passerelle);
  for (const sx of [-1.45, 1.45]) { const r = ombre(new THREE.Mesh(new THREE.BoxGeometry(.18, .7, 34), mCreme)); r.position.set(sx, 1.45, 9); scene.add(r); }
  for (const pz of [0, 9, 18]) { const p = new THREE.Mesh(new THREE.BoxGeometry(2, 1, 1.2), mPierre); p.position.set(0, .4, pz); scene.add(p); }
  plat(lagon(-52, 22, 8.6, 7.4, 2.2, 1.8), .26, mPierre); plat(lagon(-52, 22, 8.6, 7.4, 2.2), .36, mBassin, false);   // bassin thermal
  plat(rectArrondi(56, -6, 27, 12.5, 3), .26, mPierre); plat(rectArrondi(56, -6, 23.5, 9, 2), .36, mBassin, false);     // bassin d'eau de mer

  /* ---------- Bâtiments ---------- */
  bloc(66, 12.8, 14, 0, -47);
  bloc(22, 17.6, 19, 0, -49); pyramide(25, 8, 0, 18.1, -49);
  for (const s of [-1, 1]) {
    bloc(14, 9.6, 44, s * 40, -24);
    bloc(17, 12.8, 17, s * 40, 3); pyramide(19.5, 5.6, s * 40, 13.3, 3);
    const aile = bloc(48, 9.6, 13, s * 76, -36, s * -.42);
    const bout = bloc(15, 12.8, 15, s * 100, -25, s * -.42); pyramide(17.4, 5, 0, 13.3, 0, bout);
    dome(3.2, s * 40, 10.1, -36); dome(2.6, s * 16, 13.3, -47);
    void aile;
  }
  // pavillons d'arrivée, toits bleus
  for (const x of [-11, 0, 11]) { bloc(9, 6.4, 9, x, -64); pyramide(11, x === 0 ? 6 : 4.6, x, 6.9, -64); }
  // thalasso : verrière en berceau et coupole
  bloc(32, 6.4, 21, -82, 6);
  const verriere = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 6.2, 25, 28, 1, true, 0, Math.PI), mVerre); verriere.rotation.z = Math.PI / 2; verriere.position.set(-82, 6.9, 6); scene.add(verriere);
  for (const sx of [-1, 1]) { const f = new THREE.Mesh(new THREE.CircleGeometry(6.2, 28, 0, Math.PI), mVerre); f.rotation.y = sx * Math.PI / 2; f.position.set(-82 + sx * 12.5, 6.9, 6); scene.add(f); }
  bloc(12, 9.6, 12, -64, 2); dome(5, -64, 10.1, 2);
  // bar de piscine et kiosque de plage
  bloc(8.5, 3.6, 8.5, 30, 27); pyramide(11.5, 3.6, 30, 4.1, 27);
  const kiosque = new THREE.Group();
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const p = ombre(new THREE.Mesh(new THREE.BoxGeometry(.3, 3, .3), mBois)); p.position.set(a * 2.3, 1.5, b * 2.3); kiosque.add(p); }
  const toitK = ombre(new THREE.Mesh(new THREE.ConeGeometry(4.3, 1.6, 4), mCreme)); toitK.rotation.y = Math.PI / 4; toitK.position.y = 3.8; kiosque.add(toitK);
  kiosque.position.set(-62, 0, 46); scene.add(kiosque);
  // tennis
  const cT = document.createElement('canvas'); cT.width = 256; cT.height = 512; const gT = cT.getContext('2d');
  gT.fillStyle = '#5f8a57'; gT.fillRect(0, 0, 256, 512); gT.fillStyle = '#b4573f'; gT.fillRect(34, 60, 188, 392);
  gT.strokeStyle = '#fff'; gT.lineWidth = 3; gT.strokeRect(34, 60, 188, 392); gT.strokeRect(58, 60, 140, 392); gT.strokeRect(58, 152, 140, 208);
  gT.beginPath(); gT.moveTo(128, 152); gT.lineTo(128, 360); gT.moveTo(24, 256); gT.lineTo(232, 256); gT.stroke();
  const texT = new THREE.CanvasTexture(cT); texT.colorSpace = THREE.SRGBColorSpace; texT.anisotropy = 8;
  for (const x of [84, 101]) { const c = new THREE.Mesh(new THREE.PlaneGeometry(15, 30), M(0xffffff, { map: texT })); c.rotation.x = -Math.PI / 2; c.position.set(x, .22, 14); c.receiveShadow = true; scene.add(c); }

  /* ---------- Palmiers, buissons, plage ---------- */
  const zonesInterdites = [[-33, 33, -58, -38], [-48, -32, -48, 13], [32, 48, -48, 13], [-100, -56, -6, 18], [40, 72, -14, 2], [74, 110, -3, 31], [24, 36, 21, 33], [-2.4, 2.4, -40, 40], [-112, -50, -52, -18], [50, 112, -52, -18]];
  const libre = (x, z, marge = 0) => {
    if (zonesInterdites.some(r => x > r[0] - marge && x < r[1] + marge && z > r[2] - marge && z < r[3] + marge)) return false;
    const dx = (x - L.cx) / (L.rx), dz = (z - L.cz) / (L.rz), a = Math.atan2(dz, dx); if (Math.hypot(dx, dz) < rayonLagon(a, L.s) + .16 + marge * .03) return false;
    if (Math.hypot(x + 52, z - 22) < 12.5) return false; return true;
  };
  const palmiers = [];
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + alea() * .12, r = rayonLagon(a, L.s), k = 5 + alea() * 5; const x = L.cx + Math.cos(a) * (L.rx * r + k), z = L.cz + Math.sin(a) * (L.rz * r + k); if (libre(x, z) && z < 35) palmiers.push([x, z]); }
  for (let x = -104; x <= 104; x += 8.5) if (Math.abs(x) > 5) palmiers.push([x + alea() * 3 - 1.5, 33.5 + alea() * 1.6]);
  for (let i = 0, n = 0; n < 34 && i < 600; i++) { const x = alea() * 204 - 102, z = alea() * 62 - 30; if (libre(x, z, 2)) { palmiers.push([x, z]); n++; } }
  for (let i = 0, n = 0; n < 10 && i < 200; i++) { const x = alea() * 54 - 27, z = -36 + alea() * 12; if (libre(x, z, 1.5)) { palmiers.push([x, z]); n++; } }
  for (let z = -72; z >= -116; z -= 9) { palmiers.push([-6.5, z], [6.5, z]); }
  palmiers.push([-15.5, 8.6], [-13, 6.6], [-12.6, 9.8]);
  for (let i = 0; i < 46; i++) { const x = alea() * 520 - 260, z = -80 - alea() * 190; if (Math.abs(x) > 34 || z < -122) palmiers.push([x, z]); }
  const gTronc = new THREE.CylinderGeometry(.15, .3, 1, 6); gTronc.translate(0, .5, 0);
  const palmes = [];
  const palme = (long, larg, ang, leve) => { const g = new THREE.PlaneGeometry(long, larg, 7, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = (p.getX(i) + long / 2) / long, w = p.getY(i); p.setXYZ(i, t * long, Math.sin(t * Math.PI * .62) * leve - t * t * long * .55 - Math.abs(w) * .22, w * (1 - t * .82)); } g.rotateY(ang); return g; };
  for (let i = 0; i < 10; i++) palmes.push(palme(4.1, 1.05, i / 10 * Math.PI * 2 + .1, .95));
  for (let i = 0; i < 6; i++) palmes.push(palme(2.9, .8, i / 6 * Math.PI * 2 + .5, 1.7));
  const gPalme = mergeGeometries(palmes); gPalme.computeVertexNormals();
  const iTronc = new THREE.InstancedMesh(gTronc, mTronc, palmiers.length), iPalme = new THREE.InstancedMesh(gPalme, mPalme, palmiers.length), o = new THREE.Object3D();
  palmiers.forEach(([x, z], i) => { const h = 5.6 + alea() * 4.2, s = .85 + alea() * .4, r = alea() * 6.28;
    o.position.set(x, 0, z); o.rotation.set((alea() - .5) * .1, r, (alea() - .5) * .1); o.scale.set(s, h, s); o.updateMatrix(); iTronc.setMatrixAt(i, o.matrix);
    o.position.set(x, h - .1, z); o.rotation.set(0, r, 0); o.scale.setScalar(s); o.updateMatrix(); iPalme.setMatrixAt(i, o.matrix); });
  iTronc.castShadow = iPalme.castShadow = true; iPalme.receiveShadow = true; scene.add(iTronc, iPalme);
  const nB = 90, iBuisson = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), mBuisson, nB);
  for (let i = 0, n = 0; n < nB && i < 2000; i++) { const x = alea() * 208 - 104, z = alea() * 64 - 30; if (!libre(x, z, 1)) continue; const s = .7 + alea() * .9; o.position.set(x, .25, z); o.rotation.set(0, 0, 0); o.scale.set(s * 1.3, s * .75, s * 1.3); o.updateMatrix(); iBuisson.setMatrixAt(n++, o.matrix); }
  iBuisson.castShadow = true; scene.add(iBuisson);
  // 30 parasols et 70 transats, comme sur la plage de l'hôtel
  const nP = 30, iParasol = new THREE.InstancedMesh(new THREE.ConeGeometry(1.75, .85, 12), mPaille, nP), iMat = new THREE.InstancedMesh(new THREE.CylinderGeometry(.05, .05, 2.3, 5), mBois, nP), iTransat = new THREE.InstancedMesh(new THREE.BoxGeometry(.72, .2, 1.9), mTransat, 70);
  let nt = 0; o.rotation.set(0, 0, 0); o.scale.setScalar(1);
  for (let i = 0; i < nP; i++) { const x = -40.5 + (i % 10) * 9 + (Math.floor(i / 10) % 2) * 2.2, z = 42.5 + Math.floor(i / 10) * 5.2;
    o.position.set(x, 2.6, z); o.updateMatrix(); iParasol.setMatrixAt(i, o.matrix); o.position.set(x, 1.15, z); o.updateMatrix(); iMat.setMatrixAt(i, o.matrix);
    for (const dx of [-1, 1]) { o.position.set(x + dx * .95, .3, z + .4); o.updateMatrix(); iTransat.setMatrixAt(nt++, o.matrix); } }
  for (let i = 0; nt < 70; i++) { o.position.set(-24 + i * 2.2, .5, 27.5 + Math.sin(i) * .4); o.rotation.y = Math.PI / 2 + .2; o.updateMatrix(); iTransat.setMatrixAt(nt++, o.matrix); }
  iParasol.castShadow = iTransat.castShadow = true; scene.add(iParasol, iMat, iTransat);
  // lanternes
  const lampes = []; for (let x = -100; x <= 100; x += 12.5) lampes.push([x, 38.6]); for (let z = -34; z <= 30; z += 10.5) lampes.push([-2.3, z], [2.3, z]);
  const iLampe = new THREE.InstancedMesh(new THREE.SphereGeometry(.34, 10, 8), mLampe, lampes.length), iPied = new THREE.InstancedMesh(new THREE.CylinderGeometry(.05, .07, 2, 5), mBois, lampes.length);
  o.rotation.set(0, 0, 0); lampes.forEach(([x, z], i) => { o.position.set(x, 2.25, z); o.updateMatrix(); iLampe.setMatrixAt(i, o.matrix); o.position.set(x, 1, z); o.updateMatrix(); iPied.setMatrixAt(i, o.matrix); });
  scene.add(iLampe, iPied);

  /* ---------- Lumière et heures ---------- */
  const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1); scene.add(hemi);
  const soleil = new THREE.DirectionalLight(0xffffff, 3); soleil.castShadow = true; soleil.shadow.mapSize.set(2048, 2048);
  Object.assign(soleil.shadow.camera, { left: -150, right: 150, top: 120, bottom: -120, near: 10, far: 520 }); soleil.shadow.bias = -.0004; soleil.shadow.normalBias = .6; scene.add(soleil, soleil.target);
  const feux = [[-20, 4, 26], [22, 4, -8], [0, 9, -34], [-70, 5, 22]].map(p => { const l = new THREE.PointLight(0xffb866, 0, 90, 1.6); l.position.set(...p); scene.add(l); return l; });
  const C = h => new THREE.Color(h);
  const HEURES = {
    jour: { pos: [-90, 150, 70], soleil: C(0xfff3dc), iS: 3.1, ciel: C(0xcfe6f7), sol: C(0xc9b58c), iH: 1.15, haut: C(0x4c96d6), horizon: C(0xd4eaf6), peu: C(0x45c6cb), prof: C(0x0d5d99), lumMer: 1, bassin: 1, fen: 0, feu: 0 },
    dore: { pos: [-150, 78, 60], soleil: C(0xffc98f), iS: 3.2, ciel: C(0xe6dcd2), sol: C(0xa58a6c), iH: 1.05, haut: C(0x5f8fc6), horizon: C(0xf4dcc0), peu: C(0x63b3b6), prof: C(0x245a88), lumMer: .92, bassin: .95, fen: .45, feu: 40 },
    nuit: { pos: [80, 130, 110], soleil: C(0x8ea9dc), iS: .5, ciel: C(0x20345c), sol: C(0x0a1120), iH: .55, haut: C(0x050d1c), horizon: C(0x172a4c), peu: C(0x124464), prof: C(0x061a2e), lumMer: .8, bassin: .9, fen: 1.7, feu: 420 },
  };
  const cle = ['iS', 'iH', 'lumMer', 'bassin', 'fen', 'feu'], col = ['soleil', 'ciel', 'sol', 'haut', 'horizon', 'peu', 'prof'];
  const E = { pos: new THREE.Vector3(...HEURES.dore.pos) }; for (const k of cle) E[k] = HEURES.dore[k]; for (const k of col) E[k] = HEURES.dore[k].clone();
  let cible = HEURES.dore; const vPos = new THREE.Vector3();
  function appliquer(f) {
    for (const k of cle) E[k] += (cible[k] - E[k]) * f; for (const k of col) E[k].lerp(cible[k], f); E.pos.lerp(vPos.set(...cible.pos), f);
    soleil.position.copy(E.pos); soleil.color.copy(E.soleil); soleil.intensity = E.iS; hemi.color.copy(E.ciel); hemi.groundColor.copy(E.sol); hemi.intensity = E.iH;
    U.uHaut.value.copy(E.haut); U.uHorizon.value.copy(E.horizon); U.uPeuProfond.value.copy(E.peu); U.uProfond.value.copy(E.prof); U.uSoleil.value.copy(E.soleil); U.uLum.value = E.lumMer; U.uBassinLum.value = E.bassin;
    scene.fog.color.copy(E.horizon);
    for (const m of facades) m.emissiveIntensity = E.fen; mVerre.emissiveIntensity = E.fen * .5; mLampe.emissiveIntensity = E.fen * 3.2; for (const l of feux) l.intensity = E.feu;
  }
  appliquer(1);
  document.querySelectorAll('[data-heure]').forEach(b => b.addEventListener('click', () => { cible = HEURES[b.dataset.heure]; document.querySelectorAll('[data-heure]').forEach(x => x.setAttribute('aria-pressed', x === b)); }));

  /* ---------- Repères et caméra ---------- */
  const REPERES = { suites: [40, 16, -22], thalasso: [-82, 15, 6], piscines: [14, 5, 10], plage: [-10, 5.5, 49], tables: [30, 10.5, 27], tennis: [92.5, 5, 14] };
  const boite = document.getElementById('reperes'), boutons = {};
  for (const id in REPERES) { const b = document.createElement('button'); b.type = 'button'; b.className = 'repere'; b.innerHTML = '<i></i><span></span>'; b.addEventListener('click', () => { viser(id); dispatchEvent(new CustomEvent('hp:zone', { detail: id })); }); boite.append(b); boutons[id] = b; }
  const nommer = () => { const z = window.HP?.zones?.(); if (z) for (const id in boutons) boutons[id].lastChild.textContent = z[id][0]; };
  nommer(); addEventListener('hp:langue', nommer); addEventListener('DOMContentLoaded', nommer);
  let vol = null; const dP = new THREE.Vector3(), dT = new THREE.Vector3();
  function viser(id) {
    const v = VUES[id]; if (!v) return; controls.autoRotate = false;
    vol = { p0: camera.position.clone(), t0: controls.target.clone(), p1: new THREE.Vector3(...v[0]), t1: new THREE.Vector3(...v[1]), t: 0 };
    for (const k in boutons) boutons[k].classList.toggle('actif', k === id);
  }
  document.getElementById('vue-ensemble').addEventListener('click', () => { viser('ensemble'); dispatchEvent(new CustomEvent('hp:zone', { detail: null })); });
  addEventListener('hp:suite', e => { if (e.detail) viser('suites'); else viser('ensemble'); dispatchEvent(new CustomEvent('hp:zone', { detail: null })); });
  addEventListener('hp:fermer', () => { for (const k in boutons) boutons[k].classList.remove('actif'); });
  const zoom = f => { controls.autoRotate = false; dP.copy(camera.position).sub(controls.target); const d = THREE.MathUtils.clamp(dP.length() * f, controls.minDistance, controls.maxDistance); camera.position.copy(controls.target).add(dP.setLength(d)); };
  document.getElementById('zoom-plus').addEventListener('click', () => zoom(.78)); document.getElementById('zoom-moins').addEventListener('click', () => zoom(1.28));
  canvas.addEventListener('keydown', e => { const a = { ArrowLeft: -.12, ArrowRight: .12 }[e.key]; if (a) { controls.autoRotate = false; dP.copy(camera.position).sub(controls.target).applyAxisAngle(THREE.Object3D.DEFAULT_UP, a); camera.position.copy(controls.target).add(dP); e.preventDefault(); } if (e.key === '+') zoom(.8); if (e.key === '-') zoom(1.25); });

  /* ---------- Boucle ---------- */
  let W = 0, H = 0, visible = false;
  const taille = () => { W = sceneEl.clientWidth; H = sceneEl.clientHeight; if (!W || !H) return; renderer.setSize(W, H, false); camera.aspect = W / H; camera.fov = W < 700 ? 50 : 36; camera.updateProjectionMatrix(); };
  new ResizeObserver(taille).observe(sceneEl); taille();
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }, { rootMargin: '120px' }).observe(sceneEl);
  const horloge = new THREE.Clock(), v3 = new THREE.Vector3();
  renderer.setAnimationLoop(() => {
    const dt = Math.min(horloge.getDelta(), .05); if (!visible) return;
    U.uTime.value += dt * (calme ? .25 : 1);
    appliquer(1 - Math.exp(-dt * 2.6));
    if (vol) { vol.t = Math.min(1, vol.t + dt / 1.7); const k = vol.t < .5 ? 4 * vol.t ** 3 : 1 - (-2 * vol.t + 2) ** 3 / 2; camera.position.lerpVectors(vol.p0, vol.p1, k); controls.target.lerpVectors(vol.t0, vol.t1, k); if (vol.t >= 1) vol = null; }
    controls.update();
    renderer.render(scene, camera);
    for (const id in REPERES) { v3.set(...REPERES[id]).project(camera); const b = boutons[id], vu = v3.z < 1 && Math.abs(v3.x) < 1.05 && Math.abs(v3.y) < 1.05; b.style.opacity = vu ? 1 : 0; b.style.pointerEvents = vu ? 'auto' : 'none'; if (vu) b.style.transform = `translate(${((v3.x * .5 + .5) * W).toFixed(1)}px,${((-v3.y * .5 + .5) * H).toFixed(1)}px) translate(-50%,-50%)`; }
  });
  sceneEl.classList.add('pret');
}
