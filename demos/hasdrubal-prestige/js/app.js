/* Hasdrubal Prestige, maquette : langue, galeries, réservation en direct (API publique du moteur Exely de l'hôtel) */
(() => {
const HOTEL = '6132';
const API = 'https://tn-ibe.hopenapi.com/ApiWebDistribution';
const SUITES = ['36886', '151462'];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Langue ---------- */
const EN = {
  skip: 'Skip to content', nav_contact: 'Contact', lieu: 'Thalassa &amp; Spa, Djerba',
  nav_suites: 'Suites', nav_3d: 'Book in 3D', nav_thalasso: 'Thalasso', nav_tables: 'Dining &amp; bars', nav_resort: 'The resort', nav_avis: 'Reviews',
  reserver: 'Book a stay', h1: 'Deep calm, facing the Mediterranean', hero_p: 'A five-star resort of 219 suites on Sidi Mahrez beach, Djerba.',
  arrivee: 'Check-in', depart: 'Check-out', adultes: 'Adults', des_avant: 'Suites from', des_avant2: 'From', la_nuit: 'per night', voir_dispo: 'Check availability',
  intro_phrase: 'A hotel that brings together the traditions of luxury hospitality, refinement at every moment and absolute discretion.',
  intro_p: 'On the seafront with its own private beach, close to the Djerba casino, ten minutes by car from the 27-hole golf course and 18 km from Djerba-Zarzis international airport.',
  f1: 'suites, junior and prestige', f2: 'of thalassotherapy and spa', f3: 'of private golden-sand beach', f4: 'reception, day and night',
  suites_h: 'Suites', suites_p: 'Bright and perfectly soundproofed, the suites are decorated to offer a sumptuous, comfortable setting.',
  s1_nom: 'Junior Suite, Garden View', s1_f1: 'King-size bed', s1_f2: 'Balcony, garden view',
  s1_desc: 'Bright and spacious, the suite opens onto the garden. Bathroom with separate toilet, sitting area with television, minibar and safe.',
  s1_liste: '<li>Bathtub and shower cabin</li><li>Air conditioning</li><li>Wi-Fi</li><li>Desk and armchairs</li>',
  s2_nom: 'Family Suite', s2_f1: 'Up to four beds', s2_f2: 'Terrace on the garden',
  s2_desc: 'Bright and spacious, the family suite looks onto the garden. Bathroom with separate toilet, minibar and safe.',
  s2_liste: '<li>Bathtub and shower</li><li>Air conditioning</li><li>Wi-Fi</li><li>Bathrobes and satellite television</li>',
  choisir: 'Choose this suite', s1_court: '96 m², king-size bed, balcony', s2_court: '96 m², up to four beds, terrace',
  m_h: 'Compose your stay on the model', m_p: 'Turn the resort around, choose your suite and your dates. Prices come live from the hotel\'s booking engine.',
  vue: 'Overview', aide: 'Drag to turn around the resort', h_jour: 'Day', h_dore: 'Late afternoon', h_nuit: 'Night', en_savoir: 'Learn more',
  note3d: 'Stylised model, indicative locations.', p_h: 'Your stay', direct: 'Live prices', e1: 'Your suite', e2: 'Your dates', e3: 'Adults',
  cal_legende: 'Under each date, the lowest rate per night, in euros.',
  t_h: 'Thalassotherapy &amp; spa', t_p: 'Institutes facing the Mediterranean where everything is light, well-being and rest. Calm and balance return, wrapped in the benefits of seawater and the marine climate.',
  t_liste: '<li><b>11,000 m²</b><span>including 13 private spa units of 130 m² each</span></li><li><b>Seawater</b><span>Indoor pools: a leisure pool, a rehabilitation pool, a phlebology walk and two jacuzzis</span></li><li><b>Treatments</b><span>Hydromassage, affusion and jet showers, algotherapy, 13 massage cabins and a Thai cabin</span></li><li><b>Beauty and fitness</b><span>14 beauty cabins, two hammams, saunas, fitness room, herbal tea room and hair salon</span></li>',
  ta_h: 'Dining &amp; bars', ta_p: 'Nine addresses, from breakfast facing the sea to the last drink of the night. Smart dress required.',
  ta_liste: '<li><div><h3>L\'Odalye</h3><small>Gastronomic</small></div><p>In an elegant, warm atmosphere, the chef presents refined gastronomic cuisine.</p></li><li><div><h3>Le Riviera</h3><small>À la carte</small></div><p>The flavours of Mediterranean cuisine in a beautifully decorated setting.</p></li><li><div><h3>L\'Hambra</h3><small>Tunisian cuisine</small></div><p>The delights of traditional Tunisian cuisine, in a decor that reveals the charms of the Orient.</p></li><li><div><h3>Le Mistral</h3><small>Lunch</small></div><p>Modern, varied cuisine in a relaxed atmosphere.</p></li><li><div><h3>Le Tamaris</h3><small>Breakfast</small></div><p>The morning buffet, to start the day well.</p></li><li><div><h3>Le Café Maure</h3><small>Tea and coffee</small></div><p>Mint tea and Turkish coffee in the typical setting of the Moorish café.</p></li><li><div><h3>Le Lobby Bar</h3><small>Main hall</small></div><p>A wide choice of drinks and cocktails.</p></li><li><div><h3>Le Laguna Pool Bar</h3><small>Poolside</small></div><p>Drinks, fruit juices and cocktails by the water.</p></li><li><div><h3>Le Flamingo Bar</h3><small>Night bar</small></div><p>An intimate atmosphere and chic cocktails.</p></li>',
  r_h: 'The resort', r_p: 'An escape in a prestigious seafront setting, between pools, private beach and gardens.',
  r_grille: '<article><img src="img/piscine.webp" alt="Lagoon pool" loading="lazy"><h3>Pools</h3><p>Three outdoor pools, with seawater, fresh water and ferruginous thermal water, a decanted thermal water pool and an indoor freshwater pool.</p></article><article><img src="img/plage.webp" alt="Private beach" loading="lazy"><h3>Private beach</h3><p>Golden sand, direct access and sea views. 70 sun loungers, 30 parasols and a towel service.</p></article><article><img src="img/cascade.webp" alt="Gardens and waterfall" loading="lazy"><h3>Sport and leisure</h3><p>Two tartan tennis courts, a spacious fitness room and a bridge lounge.</p></article><article><img src="img/hall.webp" alt="Hall" loading="lazy"><h3>Welcome</h3><p>Reception open day and night. Check-in from 2 pm, check-out until 12 noon.</p></article><article><img src="img/conference.webp" alt="Conference hall" loading="lazy"><h3>Seminars</h3><p>Equipped conference halls: screen, projector, sound system and Wi-Fi.</p></article><article><img src="img/entree.webp" alt="Hotel entrance" loading="lazy"><h3>Nearby</h3><p>The Djerba casino close by, the 27-hole golf course ten minutes by car, the airport 18 km away.</p></article>',
  av_sous: 'verified guest reviews, across all platforms.', av_h: 'What our guests say',
  av_liste: '<blockquote><p>“The comfort, the silence, the kindness of the staff.”</p><footer>Catherine G., Booking.com, November 2026</footer></blockquote><blockquote><p>“We came in search of calm and well-being, everything was there.”</p><footer>TripAdvisor traveller, October 2026</footer></blockquote><blockquote><p>“A loyal customer since 2018, I just spent 15 days of total rest, a beneficial disconnection.”</p><footer>Mireille B., TripAdvisor, October 2026</footer></blockquote><blockquote><p>“The hotel is amazing, the suite I got is beautiful, but most of all the staff is attentive and adorable.”</p><footer>Léa R., Google, November 2026</footer></blockquote>',
  i_h: 'Getting here',
  i_liste: '<div><dt>Address</dt><dd>1, Sidi Mahrez Beach, BP 120, Triffa, 4180 Djerba, Tunisia</dd></div><div><dt>Reception</dt><dd>+216 75 759 259, day and night</dd></div><div><dt>Email</dt><dd>prestige@hasdrubal-thalassa.com</dd></div><div><dt>Airport</dt><dd>Djerba-Zarzis, 18 km away</dd></div><div><dt>Tourist tax</dt><dd>About 12 dinars (€4) per night and per adult for foreign visitors, paid at the hotel. Children under 12 are exempt.</dd></div>',
  carte: 'View on the map', ecrire: 'Write to the hotel',
  mention: 'Demonstration mock-up prepared by Vigie for Hasdrubal Prestige Thalassa &amp; Spa Djerba. This is not the hotel\'s official website. Photos and information taken from hasdrubalprestige.tn; prices and availability read live from the hotel\'s booking engine.',
  d_titre: 'Complete your booking', d_ouvrir: 'Open on the official site', fermer: 'Close',
};
const FR = {};
$$('[data-i]').forEach(e => { if (!(e.dataset.i in FR)) FR[e.dataset.i] = e.innerHTML; });
const TXT = {
  fr: { choisir_dates: 'Choisissez vos dates d\'arrivée et de départ pour voir le prix exact de votre séjour.', choisir_depart: 'Choisissez maintenant votre date de départ.', calcul: 'Lecture des prix sur le moteur de l\'hôtel…',
    nuit: 'nuit', nuits: 'nuits', adulte: 'adulte', adultes: 'adultes', du: 'Du', au: 'au', par_nuit: 'par nuit',
    non_remb: 'Non remboursable', non_remb_d: 'Petit-déjeuner inclus. Prépayé, sans annulation ni modification.', flex: 'Flexible', flex_d: 'Petit-déjeuner inclus. Annulation gratuite, aucun prépaiement.',
    finaliser: 'Réserver ce séjour', taxe: 'Taxe de séjour non comprise. La suite se règle sur le moteur de réservation officiel de l\'hôtel.',
    aucune: 'Aucune suite n\'est disponible à ces dates pour ce nombre d\'adultes. Essayez d\'autres dates ou appelez la réception au +216 75 759 259.',
    indispo_suite: 'Cette suite n\'est pas disponible pour ce séjour. Voici l\'autre suite :', erreur: 'Les prix ne répondent pas pour le moment. Vous pouvez réserver sur le site officiel ou appeler le +216 75 759 259.',
    des: 'dès', jours: ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'], max_nuits: 'Le séjour est limité à 21 nuits en ligne.',
    alt_hero: 'Vue aérienne des bassins, des palmiers et de la mer', alt_junior: 'Suite Junior', alt_famille: 'Suite Familiale', alt_thalasso: 'Bassin d\'eau de mer sous verrière', alt_tables: 'Petit-déjeuner servi en terrasse face à la mer', alt_entree: 'Entrée de l\'hôtel à la tombée du jour' },
  en: { choisir_dates: 'Choose your check-in and check-out dates to see the exact price of your stay.', choisir_depart: 'Now choose your check-out date.', calcul: 'Reading prices from the hotel\'s engine…',
    nuit: 'night', nuits: 'nights', adulte: 'adult', adultes: 'adults', du: 'From', au: 'to', par_nuit: 'per night',
    non_remb: 'Non-refundable', non_remb_d: 'Breakfast included. Prepaid, no cancellation or changes.', flex: 'Flexible', flex_d: 'Breakfast included. Free cancellation, no prepayment.',
    finaliser: 'Book this stay', taxe: 'Tourist tax not included. The stay is paid on the hotel\'s official booking engine.',
    aucune: 'No suite is available on these dates for this number of adults. Try other dates or call reception on +216 75 759 259.',
    indispo_suite: 'This suite is not available for this stay. Here is the other suite:', erreur: 'Prices are not responding right now. You can book on the official site or call +216 75 759 259.',
    des: 'from', jours: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], max_nuits: 'Online stays are limited to 21 nights.',
    alt_hero: 'Aerial view of the pools, palm trees and the sea', alt_junior: 'Junior Suite', alt_famille: 'Family Suite', alt_thalasso: 'Seawater pool under a glass roof', alt_tables: 'Breakfast served on the terrace facing the sea', alt_entree: 'Hotel entrance at dusk' },
};
const ZONES = {
  fr: {
    suites: ['Les suites', 'Lumineuses et parfaitement insonorisées, 96 m² ouverts sur le jardin, avec balcon ou terrasse.', 'img/junior-1.jpg', '#suites'],
    thalasso: ['Thalasso & spa', '11 000 m² face à la mer : piscines couvertes d\'eau de mer, 13 unités de spa privatives, hammams et saunas.', 'img/thalasso-bassin.webp', '#thalasso'],
    piscines: ['Les piscines', 'Trois bassins extérieurs, d\'eau de mer, d\'eau douce et d\'eau thermale ferrugineuse, au milieu des palmiers.', 'img/lagune.webp', '#resort'],
    plage: ['La plage privée', '10 500 m² de sable doré en accès direct, 70 transats et 30 parasols.', 'img/plage.webp', '#resort'],
    tables: ['Tables & bars', 'Neuf adresses, de L\'Odalye gastronomique au Laguna Pool Bar, au bord de l\'eau.', 'img/resto-salle.webp', '#tables'],
    tennis: ['Tennis', 'Deux courts en tartan, pour jouer à la fraîche.', 'img/cascade.webp', '#resort'],
  },
  en: {
    suites: ['The suites', 'Bright and perfectly soundproofed, 96 m² opening onto the garden, with balcony or terrace.', 'img/junior-1.jpg', '#suites'],
    thalasso: ['Thalasso & spa', '11,000 m² facing the sea: indoor seawater pools, 13 private spa units, hammams and saunas.', 'img/thalasso-bassin.webp', '#thalasso'],
    piscines: ['The pools', 'Three outdoor pools, with seawater, fresh water and ferruginous thermal water, among the palm trees.', 'img/lagune.webp', '#resort'],
    plage: ['The private beach', '10,500 m² of golden sand with direct access, 70 sun loungers and 30 parasols.', 'img/plage.webp', '#resort'],
    tables: ['Dining & bars', 'Nine addresses, from gastronomic L\'Odalye to the Laguna Pool Bar, by the water.', 'img/resto-salle.webp', '#tables'],
    tennis: ['Tennis', 'Two tartan courts, for a game in the cool of the day.', 'img/cascade.webp', '#resort'],
  },
};
let lang = 'fr';
const t = k => TXT[lang][k];
function setLang(l) {
  lang = l; document.documentElement.lang = l;
  $$('[data-i]').forEach(e => { const v = (l === 'en' ? EN : FR)[e.dataset.i]; if (v != null) e.innerHTML = v; });
  $$('[data-alt]').forEach(e => { e.alt = t(e.dataset.alt) || ''; });
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  initGaleries(); majPrixDes(); dessinerCal(); majResultat();
  window.dispatchEvent(new CustomEvent('hp:langue', { detail: { lang: l, zones: ZONES[l] } }));
}
window.HP = { zones: () => ZONES[lang], lang: () => lang };

/* ---------- Galeries ---------- */
function initGaleries() {
  $$('[data-galerie]').forEach(g => {
    if (g.dataset.ok) return; g.dataset.ok = 1;
    const imgs = $$('img', g); let i = 0;
    const nav = document.createElement('div'); nav.className = 'nav';
    nav.innerHTML = '<button type="button" aria-label="Photo précédente"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 1 3 6l5 5"/></svg></button><button type="button" aria-label="Photo suivante"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m4 1 5 5-5 5"/></svg></button>';
    const compte = document.createElement('span'); compte.className = 'compte';
    const aller = d => { imgs[i].classList.remove('vu'); i = (i + d + imgs.length) % imgs.length; imgs[i].classList.add('vu'); compte.textContent = (i + 1) + ' / ' + imgs.length; };
    nav.children[0].onclick = () => aller(-1); nav.children[1].onclick = () => aller(1);
    g.append(nav, compte); aller(0);
  });
}

/* ---------- Réservation ---------- */
const etat = { suite: null, arrivee: null, depart: null, adultes: 2, mois: null, tarif: null };
const prixJour = {};            // prixJour[suite][iso] = prix ou null
const moisCharges = new Set();
let dispo = null, dispoCle = '', dispoEtat = 'vide';
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const aujourdhui = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const plus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const nuits = () => etat.arrivee && etat.depart ? Math.round((etat.depart - etat.arrivee) / 864e5) : 0;
const euro = (v, dec = 0) => new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { style: 'currency', currency: 'EUR', minimumFractionDigits: dec, maximumFractionDigits: dec }).format(v);
const dateLongue = d => d.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'long' });

async function chargerMois(y, m) {
  const cle = y + '-' + m; if (moisCharges.has(cle)) return; moisCharges.add(cle);
  let debut = new Date(y, m, 1); const fin = new Date(y, m + 1, 1);
  if (fin <= aujourdhui()) return; if (debut < aujourdhui()) debut = aujourdhui();
  try {
    const r = await fetch(`${API}/AvailabilityCalendar/room_type_availability_2?hotel=${HOTEL}&start_date=${iso(debut)}&end_date=${iso(fin)}&currency=EUR&max_nights=21&shared=false`);
    const j = await r.json();
    for (const rt of j.room_type_availability || []) {
      const s = String(rt.id_room_type); prixJour[s] ||= {};
      for (const a of rt.availability_date || []) prixJour[s][a.period.start_date] = a.is_available ? a.price.price_after_tax : null;
    }
  } catch (e) { moisCharges.delete(cle); }
  dessinerCal(); majPrixDes();
}
function prixDu(isoJ) {
  const liste = (etat.suite ? [etat.suite] : SUITES).map(s => prixJour[s]?.[isoJ]).filter(v => v != null);
  return liste.length ? Math.min(...liste) : (SUITES.some(s => prixJour[s] && isoJ in prixJour[s]) ? null : undefined);
}
function majPrixDes() {
  const mins = {};
  for (const s of SUITES) { const v = Object.values(prixJour[s] || {}).filter(x => x != null); if (v.length) mins[s] = Math.min(...v); }
  for (const s of SUITES) {
    $$(`[data-prix="${s}"]`).forEach(e => e.textContent = mins[s] ? euro(mins[s]) : '…');
    $$(`[data-prix-court="${s}"]`).forEach(e => e.innerHTML = mins[s] ? `${t('des')}<br><b style="font:400 1.05rem var(--serif);color:#000">${euro(mins[s])}</b>` : '');
  }
  const tous = Object.values(mins); const el = $('#des-prix');
  if (el) el.textContent = tous.length ? euro(Math.min(...tous)) + ' ' + (lang === 'fr' ? 'la nuit' : 'per night') : '…';
}
function dessinerCal() {
  const cal = $('#cal'); if (!cal || !etat.mois) return;
  const y = etat.mois.getFullYear(), m = etat.mois.getMonth();
  $('#cal-mois').textContent = etat.mois.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { month: 'long', year: 'numeric' });
  const auj = aujourdhui(); const limite = plus(auj, 364);
  $('#cal-prec').disabled = new Date(y, m, 1) <= new Date(auj.getFullYear(), auj.getMonth(), 1);
  $('#cal-suiv').disabled = new Date(y, m + 1, 1) > limite;
  let h = t('jours').map(j => `<span class="js">${j}</span>`).join('');
  const decal = (new Date(y, m, 1).getDay() + 6) % 7;
  for (let i = 0; i < decal; i++) h += '<span></span>';
  const nb = new Date(y, m + 1, 0).getDate();
  for (let d = 1; d <= nb; d++) {
    const jour = new Date(y, m, d), k = iso(jour), p = prixDu(k);
    const passe = jour < auj || jour > limite;
    const estDepartPossible = etat.arrivee && !etat.depart && jour > etat.arrivee;
    const bloque = passe || (p === null && !estDepartPossible);
    let cls = '';
    if (etat.arrivee && +jour === +etat.arrivee) cls = 'bout';
    else if (etat.depart && +jour === +etat.depart) cls = 'bout';
    else if (etat.arrivee && etat.depart && jour > etat.arrivee && jour < etat.depart) cls = 'dans';
    h += `<button type="button" data-jour="${k}" class="${cls}" ${bloque ? 'disabled' : ''} aria-label="${dateLongue(jour)}${p ? ', ' + euro(p) : ''}">${d}<small>${p ? Math.round(p) : (p === null ? '–' : '')}</small></button>`;
  }
  cal.innerHTML = h;
  chargerMois(y, m);
}
function choisirJour(k) {
  const j = parse(k);
  if (!etat.arrivee || etat.depart || j <= etat.arrivee) { etat.arrivee = j; etat.depart = null; }
  else { etat.depart = j; if (nuits() > 21) { etat.depart = plus(etat.arrivee, 21); alert(t('max_nuits')); } }
  synchroBarre(); dessinerCal(); chargerDispo();
}
function synchroBarre() {
  $('#b-in').value = etat.arrivee ? iso(etat.arrivee) : ''; $('#b-out').value = etat.depart ? iso(etat.depart) : '';
  $('#b-ad').value = etat.adultes; $('#ad-n').textContent = etat.adultes;
  if (etat.arrivee) $('#b-out').min = iso(plus(etat.arrivee, 1));
}
async function chargerDispo() {
  if (!etat.arrivee || !etat.depart) { dispo = null; dispoEtat = 'vide'; return majResultat(); }
  const cle = [iso(etat.arrivee), iso(etat.depart), etat.adultes, lang].join('|'); dispoCle = cle; dispoEtat = 'calcul'; majResultat();
  try {
    const u = `${API}/BookingForm/hotel_availability?currency=EUR&include_all_placements=false&include_promo_restricted=true&include_rates=true&include_transfers=true&language=${lang === 'fr' ? 'fr-fr' : 'en-gb'}&criterions[0].adults=${etat.adultes}&criterions[0].dates=${iso(etat.arrivee)}%3B${iso(etat.depart)}&criterions[0].hotels[0].code=${HOTEL}&audience=BookingForm`;
    const j = await (await fetch(u)).json();
    if (dispoCle !== cle) return;
    dispo = (j.room_stays || []).map(s => ({
      suite: String(s.room_types?.[0]?.code), plan: String(s.rate_plans?.[0]?.code),
      libre: !!s.rate_plans?.[0]?.cancel_penalty_group?.free_cancellation,
      total: s.total.price_after_tax, avant: s.total.discount?.basic_after_tax || null,
    }));
    dispoEtat = 'ok';
  } catch (e) { if (dispoCle !== cle) return; dispo = null; dispoEtat = 'erreur'; }
  majResultat();
}
function lienOfficiel() {
  const base = `https://hasdrubalprestige.tn/${lang === 'fr' ? 'fr-fr' : 'en-gb'}/booking/`;
  return etat.arrivee && etat.depart ? `${base}?date=${iso(etat.arrivee)}&nights=${nuits()}&adults=${etat.adultes}` : base;
}
function majResultat() {
  const el = $('#resultat'); if (!el) return;
  if (dispoEtat === 'vide') { el.innerHTML = `<p class="vide">${etat.arrivee ? t('choisir_depart') : t('choisir_dates')}</p>`; return; }
  const n = nuits();
  const resume = `<p class="resume">${t('du')} ${dateLongue(etat.arrivee)} ${t('au')} ${dateLongue(etat.depart)}, ${n} ${n > 1 ? t('nuits') : t('nuit')}, ${etat.adultes} ${etat.adultes > 1 ? t('adultes') : t('adulte')}</p>`;
  if (dispoEtat === 'calcul') { el.innerHTML = resume + `<p class="vide" style="margin-top:12px">${t('calcul')}</p>`; return; }
  if (dispoEtat === 'erreur') { el.innerHTML = resume + `<p class="vide" style="margin-top:12px">${t('erreur')}</p><a class="btn" href="${lienOfficiel()}" target="_blank" rel="noopener">${t('finaliser')}</a>`; return; }
  if (!dispo.length) { el.innerHTML = resume + `<p class="vide" style="margin-top:12px">${t('aucune')}</p>`; return; }
  let suite = etat.suite, avert = '';
  if (suite && !dispo.some(d => d.suite === suite)) { avert = `<p class="vide" style="margin-top:12px">${t('indispo_suite')}</p>`; suite = null; }
  const liste = dispo.filter(d => !suite || d.suite === suite).sort((a, b) => a.total - b.total);
  if (!liste.some(d => d.suite + '|' + d.plan === etat.tarif)) etat.tarif = liste[0].suite + '|' + liste[0].plan;
  const nom = s => (lang === 'en' ? EN : FR)[s === '36886' ? 's1_nom' : 's2_nom'];
  el.innerHTML = resume + avert + liste.map(d => {
    const id = d.suite + '|' + d.plan;
    return `<label class="tarif"><input type="radio" name="tarif" value="${id}" ${id === etat.tarif ? 'checked' : ''}>
      <span><strong>${suite ? '' : nom(d.suite) + ', '}${d.libre ? t('flex') : t('non_remb')}</strong><small>${d.libre ? t('flex_d') : t('non_remb_d')}</small></span>
      <span class="montant">${d.avant ? `<s>${euro(d.avant, 2)}</s>` : ''}<b>${euro(d.total, 2)}</b><small>${euro(d.total / n)} ${t('par_nuit')}</small></span></label>`;
  }).join('') + `<button class="btn" type="button" id="finaliser">${t('finaliser')}</button><p class="petit">${t('taxe')}</p>`;
}
function ouvrirResa() { window.open(lienOfficiel(), '_blank', 'noopener'); }
function choisirSuite(s, defiler) {
  etat.suite = etat.suite === s && !defiler ? null : s;
  $$('[data-suite-btn]').forEach(b => b.setAttribute('aria-pressed', b.dataset.suiteBtn === etat.suite));
  dessinerCal(); majResultat();
  window.dispatchEvent(new CustomEvent('hp:suite', { detail: etat.suite }));
  if (defiler) $('#maquette').scrollIntoView({ behavior: 'smooth' });
}

/* ---------- Fiche de zone (pilotée par la maquette) ---------- */
window.addEventListener('hp:zone', e => {
  const f = $('#fiche'), id = e.detail;
  if (!id || id === 'suites') { f.classList.remove('ouverte'); return; }
  const z = ZONES[lang][id]; if (!z) return;
  $('#fiche-titre').textContent = z[0]; $('#fiche-texte').textContent = z[1]; $('#fiche-img').src = z[2]; $('#fiche-lien').href = z[3];
  f.classList.add('ouverte');
});

/* ---------- Démarrage ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const auj = aujourdhui();
  etat.mois = new Date(auj.getFullYear(), auj.getMonth(), 1);
  $('#b-in').min = iso(auj); $('#b-out').min = iso(plus(auj, 1));
  initGaleries(); dessinerCal(); majResultat();
  chargerMois(auj.getFullYear(), auj.getMonth() + 1); chargerMois(auj.getFullYear(), auj.getMonth() + 2);
  $$('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));
  $('#cal').addEventListener('click', e => { const b = e.target.closest('[data-jour]'); if (b && !b.disabled) choisirJour(b.dataset.jour); });
  $('#cal-prec').onclick = () => { etat.mois = new Date(etat.mois.getFullYear(), etat.mois.getMonth() - 1, 1); dessinerCal(); };
  $('#cal-suiv').onclick = () => { etat.mois = new Date(etat.mois.getFullYear(), etat.mois.getMonth() + 1, 1); dessinerCal(); };
  $('#ad-moins').onclick = () => { if (etat.adultes > 1) { etat.adultes--; synchroBarre(); chargerDispo(); } };
  $('#ad-plus').onclick = () => { if (etat.adultes < 4) { etat.adultes++; synchroBarre(); chargerDispo(); } };
  $$('[data-suite-btn]').forEach(b => b.onclick = () => choisirSuite(b.dataset.suiteBtn));
  $$('[data-choisir]').forEach(b => b.onclick = () => choisirSuite(b.dataset.choisir, true));
  $('#b-in').onchange = e => { if (e.target.value) { $('#b-out').min = iso(plus(parse(e.target.value), 1)); if (!$('#b-out').value || $('#b-out').value <= e.target.value) $('#b-out').value = iso(plus(parse(e.target.value), 3)); } };
  $('#barre').onsubmit = e => {
    e.preventDefault();
    const a = parse($('#b-in').value), d = parse($('#b-out').value); if (!(d > a)) return;
    etat.arrivee = a; etat.depart = Math.round((d - a) / 864e5) > 21 ? plus(a, 21) : d; etat.adultes = +$('#b-ad').value;
    etat.mois = new Date(a.getFullYear(), a.getMonth(), 1);
    synchroBarre(); dessinerCal(); chargerDispo();
    $('#maquette').scrollIntoView({ behavior: 'smooth' });
  };
  $('#resultat').addEventListener('change', e => { if (e.target.name === 'tarif') etat.tarif = e.target.value; });
  $('#resultat').addEventListener('click', e => { if (e.target.id === 'finaliser') ouvrirResa(); });
  $('#resa-fermer').onclick = () => { $('#resa').close(); $('#resa-cadre').src = 'about:blank'; };
  $('#fiche-fermer').onclick = () => { $('#fiche').classList.remove('ouverte'); window.dispatchEvent(new CustomEvent('hp:fermer')); };
  $('#fiche-lien').onclick = () => $('#fiche').classList.remove('ouverte');
  // note en direct
  fetch(`https://tn-ibe.hopenapi.com/reputation-booking-form-api/hotel-info?hotelCode=${HOTEL}&languageCode=fr`).then(r => r.json()).then(j => {
    if (j.hotel_rating) $('#note-val').textContent = j.hotel_rating.toFixed(1).replace('.', lang === 'fr' ? ',' : '.');
    if (j.reviews_count) $('#note-nb').textContent = j.reviews_count.toLocaleString('fr-FR');
  }).catch(() => {});
});
})();
