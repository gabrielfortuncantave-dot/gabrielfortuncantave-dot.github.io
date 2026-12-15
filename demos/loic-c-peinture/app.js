// Loïc C Peinture : statut d'ouverture, photos agrandies, réservation par e-mail.

(function () {
  'use strict';

  // Les demandes de rendez-vous partent par Netlify Forms : une fois le site en ligne,
  // Netlify envoie chaque demande par e-mail à l'adresse réglée dans son tableau de bord
  // (Forms > Notifications). Rien à changer dans ce fichier pour changer de destinataire.
  var EMAIL_SECOURS = 'loic.cpeinture@gmail.com';
  var APERCU_LOCAL = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /(^|\.)(gabrielfortun\.com|github\.io)$/.test(location.hostname);

  var JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

  function dateLongue(d) {
    var n = d.getDate();
    return JOURS[d.getDay()] + ' ' + (n === 1 ? '1er' : n) + ' ' + MOIS[d.getMonth()] + ' ' + d.getFullYear();
  }

  // --- Ouvert ou fermé, à l'heure de Paris (lundi au samedi, 7h à 18h30) ---
  (function statut() {
    var el = document.getElementById('statut');
    if (!el) { return; }
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Paris', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      var v = {};
      parts.forEach(function (p) { v[p.type] = p.value; });
      var jour = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(v.weekday);
      var minutes = parseInt(v.hour, 10) * 60 + parseInt(v.minute, 10);
      var ouvre = 7 * 60, ferme = 18 * 60 + 30;
      var texte;
      if (jour !== 0 && minutes >= ouvre && minutes < ferme) {
        texte = 'Ouvert, ferme à 18h30';
        el.classList.add('ouvert');
      } else if (jour !== 0 && minutes < ouvre) {
        texte = 'Fermé, ouvre à 7h';
      } else if (jour === 6 || jour === 0) {
        texte = 'Fermé, ouvre lundi à 7h';
      } else {
        texte = 'Fermé, ouvre demain à 7h';
      }
      el.textContent = texte;
      el.hidden = false;
    } catch (e) { /* le statut reste masqué */ }
  })();

  // --- Photos agrandies ---
  (function zoom() {
    var boite = document.getElementById('zoom');
    if (!boite || typeof boite.showModal !== 'function') { return; }
    var image = document.getElementById('zoom-img');
    var legende = document.getElementById('zoom-legende');

    document.querySelectorAll('.zoomable img').forEach(function (img) {
      var bouton = document.createElement('button');
      bouton.type = 'button';
      bouton.className = 'zoom-btn';
      bouton.setAttribute('aria-label', 'Agrandir la photo : ' + img.alt);
      img.parentNode.insertBefore(bouton, img);
      bouton.appendChild(img);
      bouton.addEventListener('click', function () {
        image.src = img.currentSrc || img.src;
        image.alt = img.alt;
        legende.textContent = img.alt;
        boite.showModal();
      });
    });

    document.getElementById('zoom-fermer').addEventListener('click', function () { boite.close(); });
    boite.addEventListener('click', function (e) { if (e.target === boite) { boite.close(); } });
  })();

  // --- Réservation ---
  var form = document.getElementById('resa');
  if (!form) { return; }

  var calJours = document.getElementById('cal-jours');
  var calMois = document.getElementById('cal-mois');
  var btnPrec = document.getElementById('cal-prec');
  var btnSuiv = document.getElementById('cal-suiv');
  var recap = document.getElementById('recap');
  var erreur = document.getElementById('resa-erreur');
  var envoyer = document.getElementById('resa-envoyer');
  var panneauOk = document.getElementById('resa-ok');

  var aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0);
  var premierJour = new Date(aujourdhui); premierJour.setDate(premierJour.getDate() + 1);   // à partir de demain
  var dernierJour = new Date(aujourdhui); dernierJour.setDate(dernierJour.getDate() + 60);  // jusqu'à 2 mois
  var moisAffiche = new Date(premierJour.getFullYear(), premierJour.getMonth(), 1);
  var jourChoisi = null;

  function cle(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

  // Jours fériés français de l'année (fixes et liés à Pâques).
  var feriesCache = {};
  function feries(annee) {
    if (feriesCache[annee]) { return feriesCache[annee]; }
    var a = annee % 19, b = Math.floor(annee / 100), c = annee % 100;
    var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var moisP = Math.floor((h + l - 7 * m + 114) / 31) - 1, jourP = ((h + l - 7 * m + 114) % 31) + 1;
    var paques = new Date(annee, moisP, jourP);
    function plus(n) { var x = new Date(paques); x.setDate(x.getDate() + n); return x; }
    var liste = [
      new Date(annee, 0, 1), plus(1), new Date(annee, 4, 1), new Date(annee, 4, 8), plus(39), plus(50),
      new Date(annee, 6, 14), new Date(annee, 7, 15), new Date(annee, 10, 1), new Date(annee, 10, 11), new Date(annee, 11, 25)
    ];
    var set = {};
    liste.forEach(function (x) { set[cle(x)] = true; });
    feriesCache[annee] = set;
    return set;
  }

  function reservable(d) {
    return d >= premierJour && d <= dernierJour && d.getDay() !== 0 && !feries(d.getFullYear())[cle(d)];
  }

  function dessinerCalendrier() {
    var annee = moisAffiche.getFullYear(), mois = moisAffiche.getMonth();
    calMois.textContent = MOIS[mois] + ' ' + annee;
    calJours.textContent = '';
    var decalage = (new Date(annee, mois, 1).getDay() + 6) % 7;   // la semaine commence le lundi
    for (var v = 0; v < decalage; v++) { calJours.appendChild(document.createElement('span')); }
    var nbJours = new Date(annee, mois + 1, 0).getDate();
    for (var n = 1; n <= nbJours; n++) {
      var d = new Date(annee, mois, n);
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = n;
      b.setAttribute('aria-label', dateLongue(d));
      if (!reservable(d)) {
        b.disabled = true;
      } else {
        b.setAttribute('aria-pressed', String(!!jourChoisi && cle(jourChoisi) === cle(d)));
        b.addEventListener('click', choisirJour.bind(null, d));
      }
      calJours.appendChild(b);
    }
    btnPrec.disabled = new Date(annee, mois, 1) <= new Date(premierJour.getFullYear(), premierJour.getMonth(), 1);
    btnSuiv.disabled = new Date(annee, mois + 1, 1) > dernierJour;
  }

  function choisirJour(d) {
    jourChoisi = d;
    dessinerCalendrier();
    var actif = calJours.querySelector('[aria-pressed="true"]');
    if (actif) { actif.focus(); }
    majRecap();
  }

  btnPrec.addEventListener('click', function () { moisAffiche.setMonth(moisAffiche.getMonth() - 1); dessinerCalendrier(); });
  btnSuiv.addEventListener('click', function () { moisAffiche.setMonth(moisAffiche.getMonth() + 1); dessinerCalendrier(); });

  function valeur(nom) {
    var el = form.elements[nom];
    return el && el.value ? String(el.value).trim() : '';
  }

  function momentCourt() {
    return valeur('moment').replace(/\s*\(.*\)$/, '').toLowerCase();
  }

  function majRecap() {
    if (!jourChoisi) { recap.textContent = 'Choisissez un jour dans le calendrier.'; return; }
    var type = valeur('rendez-vous').indexOf('3D') > -1 ? 'Présentation 3D' : 'Devis gratuit';
    var moment = valeur('moment') ? ', ' + momentCourt() : '';
    recap.textContent = type + ' : ' + dateLongue(jourChoisi) + moment + '.';
  }
  form.addEventListener('change', majRecap);

  // Les boutons « Réserver une présentation 3D » cochent le bon rendez-vous.
  document.querySelectorAll('[data-type="3d"]').forEach(function (lien) {
    lien.addEventListener('click', function () {
      document.getElementById('type-3d').checked = true;
      majRecap();
    });
  });

  function signaler(message, champ) {
    erreur.textContent = message;
    erreur.hidden = false;
    if (champ) { champ.setAttribute('aria-invalid', 'true'); champ.focus(); }
  }

  function lienSecours() {
    var corps = [
      'Bonjour Loïc,', '',
      'Je souhaite un rendez-vous : ' + valeur('rendez-vous'),
      'Jour souhaité : ' + (jourChoisi ? dateLongue(jourChoisi) : ''),
      'Moment : ' + valeur('moment'),
      'Nom : ' + valeur('nom'),
      'Téléphone : ' + valeur('telephone'),
      'Commune du chantier : ' + valeur('commune'),
      'Travaux : ' + valeur('travaux'), '',
      valeur('projet')
    ].join('\n');
    return 'mailto:' + EMAIL_SECOURS + '?subject=' + encodeURIComponent('Demande de rendez-vous') + '&body=' + encodeURIComponent(corps);
  }

  function echec() {
    erreur.innerHTML = 'L\'envoi n\'a pas fonctionné. Appelez le <a href="tel:+33663351456">06 63 35 14 56</a> ou <a href="' + lienSecours() + '">envoyez la demande depuis votre messagerie</a>.';
    erreur.hidden = false;
  }

  form.addEventListener('submit', function (evenement) {
    evenement.preventDefault();
    erreur.hidden = true;
    ['nom', 'telephone', 'email'].forEach(function (n) { form.elements[n].removeAttribute('aria-invalid'); });

    if (!jourChoisi) { signaler('Choisissez un jour dans le calendrier.'); document.getElementById('cal').scrollIntoView({ block: 'center' }); return; }
    if (!valeur('moment')) { signaler('Indiquez le moment de la journée qui vous arrange.'); form.elements.moment[0].focus(); return; }
    if (!valeur('nom')) { signaler('Indiquez votre nom.', form.elements.nom); return; }
    if (valeur('telephone').replace(/\D/g, '').length < 9) { signaler('Indiquez un numéro de téléphone pour que Loïc puisse vous rappeler.', form.elements.telephone); return; }
    if (valeur('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeur('email'))) { signaler('Cette adresse e-mail ne semble pas complète.', form.elements.email); return; }

    var jourTexte = dateLongue(jourChoisi);
    var resume = valeur('rendez-vous') + ', ' + jourTexte + ', ' + momentCourt();
    form.elements.jour.value = jourTexte;
    form.elements.subject.value = 'Demande de rendez-vous : ' + jourTexte + ', ' + momentCourt() + ' (' + valeur('nom') + ')';

    // Champ piège rempli : c'est un robot, on n'envoie rien.
    if (valeur('site')) { afficherOk(resume); return; }

    // En aperçu local il n'y a pas de serveur d'envoi : on montre l'écran de fin, avec la mention.
    if (APERCU_LOCAL) { afficherOk(resume, true); return; }

    envoyer.disabled = true;
    envoyer.textContent = 'Envoi en cours…';

    var arret = typeof AbortController === 'function' ? new AbortController() : null;
    var minuterie = setTimeout(function () { if (arret) { arret.abort(); } }, 20000);

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString(),
      signal: arret ? arret.signal : undefined
    })
      .then(function (reponse) {
        if (!reponse.ok) { throw new Error('envoi refusé'); }
        afficherOk(resume);
      })
      .catch(echec)
      .then(function () {
        clearTimeout(minuterie);
        envoyer.disabled = false;
        envoyer.textContent = 'Envoyer ma demande de rendez-vous';
      });
  });

  function afficherOk(resume, apercu) {
    document.getElementById('resa-ok-texte').textContent = 'Votre demande : ' + resume + '.';
    document.getElementById('resa-apercu').hidden = !apercu;
    form.hidden = true;
    panneauOk.hidden = false;
    panneauOk.focus();
    panneauOk.scrollIntoView({ block: 'center' });
  }

  document.getElementById('resa-autre').addEventListener('click', function () {
    panneauOk.hidden = true;
    form.hidden = false;
    form.reset();
    jourChoisi = null;
    dessinerCalendrier();
    majRecap();
    form.scrollIntoView({ block: 'start' });
  });

  dessinerCalendrier();
})();
