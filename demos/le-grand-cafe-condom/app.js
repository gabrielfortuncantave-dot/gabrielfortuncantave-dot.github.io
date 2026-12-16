/* Le Grand Café, Condom : en-tête, pied, horaires en direct, galerie, carte, formulaire. */

const CAFE = {
  nom: 'Le Grand Café',
  tel: '05 62 28 15 26',
  telLien: '+33562281526',
  mobile: '06 87 22 56 22',
  mobileLien: '+33687225622',
  /* CONFIRM: adresse e-mail publiée par l'office de tourisme (tourisme-occitanie.com). À valider avec le gérant avant mise en ligne. */
  email: 'cocktail32@hotmail.fr',
  facebook: 'https://facebook.com/Grandcafecondom',
  itineraire: 'https://www.google.com/maps/dir/?api=1&destination=43.9575149,0.3723919',
  avisGoogle: 'https://www.google.com/maps/place/?q=place_id:ChIJq6dGKqE8qhIR597lSj_xmRo',
  /* Horaires relevés sur la fiche Google du café (novembre 2026). Index 0 = dimanche. [ouverture, fermeture] en minutes. */
  horaires: [
    [420, 1260], // dimanche 7 h - 21 h
    [420, 1260], // lundi
    [420, 1410], // mardi 7 h - 23 h 30
    [420, 1260], // mercredi
    [420, 1260], // jeudi
    [420, 1380], // vendredi 7 h - 23 h
    [420, 1320], // samedi 7 h - 22 h
  ],
};

const JOURS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const IC = {
  tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  plan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
};

const fmt = (min) => {
  const h = Math.floor(min / 60), m = min % 60;
  return m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`;
};

/* Heure actuelle à Condom, quel que soit le fuseau du visiteur. */
function maintenantACondom() {
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false })
    .formatToParts(new Date()).reduce((a, x) => (a[x.type] = x.value, a), {});
  const jour = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
  return { jour, minutes: (Number(p.hour) % 24) * 60 + Number(p.minute) };
}

function etatOuverture() {
  const { jour, minutes } = maintenantACondom();
  const [o, f] = CAFE.horaires[jour];
  if (minutes >= o && minutes < f) {
    const reste = f - minutes;
    return { ouvert: true, texte: reste <= 45 ? `Ouvert, ferme bientôt (${fmt(f)})` : `Ouvert en ce moment, jusqu'à ${fmt(f)}` };
  }
  if (minutes < o) return { ouvert: false, texte: `Fermé pour l'instant, ouvre à ${fmt(o)}` };
  const demain = (jour + 1) % 7;
  return { ouvert: false, texte: `Fermé pour ce soir, ouvre demain à ${fmt(CAFE.horaires[demain][0])}` };
}

/* ---------- En-tête et pied communs ---------- */
const PAGES = [
  ['accueil', 'index.html', 'Le café'],
  ['carte', 'carte.html', 'La carte'],
  ['glacier', 'glacier.html', 'Côté Glacier'],
  ['infos', 'infos.html', 'Horaires et accès'],
];

function monterEntete() {
  const page = document.body.dataset.page;
  const liens = PAGES.map(([id, href, nom]) => `<a href="${href}"${id === page ? ' aria-current="page"' : ''}>${nom}</a>`).join('');
  const el = document.createElement('header');
  el.className = 'entete';
  el.innerHTML = `
    <div class="wrap entete__in">
      <a class="marque" href="index.html" aria-label="Le Grand Café, accueil"><b>Le Grand Café</b><span>Condom, Gers</span></a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav class="nav" id="nav" aria-label="Navigation principale">
        ${liens}
        <a class="btn btn--plein" href="tel:${CAFE.telLien}">${IC.tel}${CAFE.tel}</a>
      </nav>
    </div>`;
  const store = document.createElement('div');
  store.className = 'store';
  store.setAttribute('aria-hidden', 'true');
  document.body.prepend(el, store);

  const burger = el.querySelector('.burger'), nav = el.querySelector('.nav');
  burger.addEventListener('click', () => {
    const ouvert = nav.classList.toggle('est-ouverte');
    burger.setAttribute('aria-expanded', ouvert);
    burger.textContent = ouvert ? 'Fermer' : 'Menu';
    document.body.classList.toggle('nav-ouverte', ouvert);
  });
}

function monterPied() {
  const lignes = [1, 2, 3, 4, 5, 6, 0].map((j) => `<li>${JOURS[j]} : ${fmt(CAFE.horaires[j][0])} à ${fmt(CAFE.horaires[j][1])}</li>`).join('');
  const el = document.createElement('footer');
  el.className = 'pied';
  el.innerHTML = `
    <div class="wrap">
      <div class="pied__in">
        <div>
          <a class="marque" href="index.html"><b>Le Grand Café</b><span>Condom, Gers</span></a>
          <p>Café, bar, glacier et PMU, place Saint-Pierre, face à la cathédrale. Ouvert tous les jours dès 7 h.</p>
        </div>
        <div>
          <h3>Nous trouver</h3>
          <ul>
            <li>11 rue Charron, place Saint-Pierre</li>
            <li>32100 Condom</li>
            <li><a href="tel:${CAFE.telLien}">${CAFE.tel}</a></li>
            <li><a href="${CAFE.itineraire}" target="_blank" rel="noopener">Voir l'itinéraire</a></li>
          </ul>
        </div>
        <div>
          <h3>Horaires</h3>
          <ul>${lignes}</ul>
        </div>
        <div>
          <h3>Suivre le café</h3>
          <ul>
            <li><a href="${CAFE.facebook}" target="_blank" rel="noopener">Facebook</a></li>
            <li><a href="${CAFE.avisGoogle}" target="_blank" rel="noopener">Avis Google</a></li>
            <li><a href="carte.html">La carte</a></li>
            <li><a href="glacier.html">Côté Glacier</a></li>
          </ul>
        </div>
      </div>
      <div class="pied__bas">
        <p>L'abus d'alcool est dangereux pour la santé, à consommer avec modération.</p>
        <p>Maquette de démonstration préparée pour Le Grand Café. Photos : page Facebook du café.</p>
      </div>
    </div>`;
  document.body.append(el);

  const barre = document.createElement('div');
  barre.className = 'barre';
  barre.innerHTML = `<a href="tel:${CAFE.telLien}">${IC.tel}Appeler</a><a href="${CAFE.itineraire}" target="_blank" rel="noopener">${IC.plan}Itinéraire</a>`;
  document.body.append(barre);
}

/* ---------- Horaires en direct ---------- */
function monterEtat() {
  const e = etatOuverture();
  document.querySelectorAll('[data-etat]').forEach((el) => {
    el.textContent = e.texte;
    el.classList.add('etat', e.ouvert ? 'est-ouvert' : 'est-ferme');
  });
  const { jour } = maintenantACondom();
  document.querySelectorAll('[data-horaires]').forEach((table) => {
    table.innerHTML = '<caption class="skip">Horaires d\'ouverture</caption>' + [1, 2, 3, 4, 5, 6, 0].map((j) =>
      `<tr${j === jour ? ' class="est-jour"' : ''}><th scope="row">${JOURS[j]}${j === jour ? " (aujourd'hui)" : ''}</th><td>${fmt(CAFE.horaires[j][0])} à ${fmt(CAFE.horaires[j][1])}</td></tr>`).join('');
  });
}

/* ---------- La journée : met en avant le moment en cours ---------- */
function monterJournee() {
  const moments = [...document.querySelectorAll('.moment[data-de]')];
  if (!moments.length) return;
  const { minutes } = maintenantACondom();
  if (!etatOuverture().ouvert) return;
  const actuel = moments.find((m) => minutes >= Number(m.dataset.de) && minutes < Number(m.dataset.a));
  if (actuel) actuel.classList.add('est-actuel');
}

/* ---------- Galerie ---------- */
function monterGalerie() {
  const boutons = document.querySelectorAll('.galerie button');
  if (!boutons.length) return;
  const d = document.createElement('dialog');
  d.className = 'visionneuse';
  d.innerHTML = '<form method="dialog"><button>Fermer</button></form><img alt=""><p></p>';
  document.body.append(d);
  const img = d.querySelector('img'), leg = d.querySelector('p');
  boutons.forEach((b) => b.addEventListener('click', () => {
    const src = b.querySelector('img');
    img.src = src.src; img.alt = src.alt; leg.textContent = src.alt;
    d.showModal();
  }));
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
}

/* ---------- La carte ----------
   CONFIRM: boissons et prix relevés sur les ardoises photographiées par le café (page Facebook, été 2020).
   Les prix ont sans doute changé : ils restent masqués tant que AFFICHER_PRIX vaut false.
   Une fois la carte validée par le gérant, passer à true. */
const AFFICHER_PRIX = false;

const CARTE = [
  { id: 'chaud', titre: 'Cafés et boissons chaudes', intro: 'Servis dès 7 h, au comptoir ou en terrasse.', familles: [
    { nom: 'Cafés', items: [
      ['Café', '', '1,50'], ['Café allongé, décaféiné', '', '1,80'], ['Déca allongé, noisette', '', '2,00'],
      ['Grand café, grand crème, déca crème', '', '2,80'], ['Cappuccino', '', '2,80'], ['Cappuccino viennois', '', '3,50'] ] },
    { nom: 'Chocolats, thés et infusions', items: [
      ['Chocolat chaud', '', '2,80'], ['Chocolat viennois', '', '3,50'],
      ['Thé', 'Nature, earl grey, breakfast, caramel, fruits rouges, vert, vert à la menthe, vert au citron, vert au jasmin', '2,80'],
      ['Infusion', 'Verveine, verveine menthe, tilleul, camomille', '2,80'] ] },
  ] },
  { id: 'frais', titre: 'Smoothies et boissons fraîches', intro: 'Douze smoothies aux fruits, et tout ce qu\'il faut pour se rafraîchir après la visite de la cathédrale.', familles: [
    { nom: 'Smoothies', detail: '35 cl', prix: '4,50', items: [
      ['Tropical', 'Mangue, ananas, citron vert'], ['Exotic', 'Mangue, ananas, fruit de la passion'], ['Yellow Slow', 'Papaye, mangue, ananas'],
      ['Vanille Fraise', 'Vanille, fraise'], ['Pinky Groowy', 'Fraise, banane'], ['Coco Mango', 'Mangue, fraise, coco'],
      ['Coconut Fever', 'Coco, ananas, banane'], ['Boost', 'Orange, mangue, carotte, citron vert, gingembre'], ['Ultra-violet', 'Banane, fraise, myrtille'],
      ['Papaya Mania', 'Fraise, pêche, papaye'], ['Melon Pop', 'Pastèque, melon, framboise, citron vert'], ['Fresh', 'Fraise, orange, menthe fraîche'] ] },
    { nom: 'Sodas, jus et eaux', items: [
      ['Sodas, 33 cl', 'Coca-Cola, Coca-Cola Zéro, Schweppes Tonic, Schweppes Agrum\', Fanta orange, Fanta citron, Ice Tea pêche, Fuze Tea, Orangina, Riqlès, Cacolac', '2,80'],
      ['Jus de fruits, 20 cl', 'Orange, pomme, pêche, abricot, ananas, ACE, citron, pamplemousse, fraise, framboise, litchi, poire, tomate', '2,80'],
      ['Sirop à l\'eau, 25 cl', 'Menthe, grenadine, citron, fraise, pêche, orgeat, violette, kiwi, cassis', '2,00'],
      ['Eaux minérales, 33 cl', 'Badoit, Evian, Vichy St-Yorre', '2,80'],
      ['Abatilles, 1 l', 'Plate ou gazeuse', '5,00'] ] },
  ] },
  { id: 'bieres', titre: 'Bières', intro: 'Quatre pressions, et les bouteilles de deux brasseries artisanales du Gers.', familles: [
    { nom: 'À la pression', detail: '25 cl ou 50 cl', items: [
      ['Pelforth', '', '2,80 / 5,60'], ['Edelweiss', 'Blanche', '4,00 / 8,00'], ['Affligem Légère', '', '4,00 / 8,00'], ['Affligem Carmin', '', '4,00 / 8,00'] ] },
    { nom: 'Bières artisanales du Gers', detail: '33 cl', prix: '4,80', items: [
      ['Brasserie du Vaillant Fourquet', 'Bio, brassée à Miradoux. La Troubadoure (blonde), La Satinée (blonde 3 grains), La Choco-Biscuit (rousse), L\'Épi-Corsée (ambrée), La Distordue blanche, La Distordue noire'],
      ['Brasserie de la Ferme En Scène', 'Brassée à Valence-sur-Baïse. La FES blonde, La FES ambrée'] ] },
  ] },
  { id: 'gascogne', titre: 'Apéritifs et digestifs de Gascogne', intro: 'Ici, l\'apéro se prend avec l\'accent : Floc, Pousse Rapière et Armagnac du pays.', familles: [
    { nom: 'Apéritifs régionaux', items: [
      ['Pousse Rapière', '12 cl. Liqueur d\'Armagnac à l\'orange et vin effervescent', '5,00'],
      ['Floc de Gascogne', '8 cl. Rouge ou blanc', '3,80'], ['Lillet', '8 cl. Rouge ou blanc', '3,80'], ['La Belle Sandrine', '8 cl', '3,80'] ] },
    { nom: 'Whiskys et digestifs', items: [
      ['Black Mountain', 'Whisky d\'Occitanie. N°1, N°2 ou NF, 2 cl ou 4 cl', '4,50 / 8,00'],
      ['Armagnac 6 ans', '4 cl', '5,00'] ] },
  ] },
];

function monterCarte() {
  const cible = document.querySelector('[data-carte]');
  if (!cible) return;
  cible.innerHTML = CARTE.map((r) => `
    <section class="rubrique" id="${r.id}">
      <div class="rubrique__tete"><h2>${r.titre}</h2><p class="lede">${r.intro}</p></div>
      <div class="rubrique__grille">
        ${r.familles.map((f) => `
          <div class="famille">
            <h3>${f.nom}${f.detail ? `<small>${f.detail}${AFFICHER_PRIX && f.prix ? `, ${f.prix} €` : ''}</small>` : ''}</h3>
            <ul>${f.items.map(([nom, desc, prix]) => `<li><b>${nom}</b>${AFFICHER_PRIX && prix ? `<i>${prix} €</i>` : ''}${desc ? `<span>${desc}</span>` : ''}</li>`).join('')}</ul>
          </div>`).join('')}
      </div>
    </section>`).join('');
}

/* ---------- Formulaire : ouvre un e-mail déjà rempli (pas de serveur) ---------- */
function monterFormulaire() {
  const f = document.querySelector('[data-formulaire]');
  if (!f) return;
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(f);
    const sujet = `Demande depuis le site : ${d.get('motif')}`;
    const corps = `Bonjour,\n\n${d.get('message')}\n\nDate souhaitée : ${d.get('date') || 'non précisée'}\nNombre de personnes : ${d.get('nombre') || 'non précisé'}\n\n${d.get('nom')}\n${d.get('tel')}`;
    window.location.href = `mailto:${CAFE.email}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
    f.querySelector('.formulaire__retour').textContent = `Votre messagerie s'ouvre avec la demande déjà rédigée. Si rien ne se passe, appelez le ${CAFE.tel}.`;
  });
}

monterEntete();
monterPied();
monterEtat();
monterJournee();
monterGalerie();
monterCarte();
monterFormulaire();
setInterval(monterEtat, 60000);
