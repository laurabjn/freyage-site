// Encadré des offres temporaires (config.js, « offres ») : cases du calendrier de l'Avent et cartes des offres en cours.
// Utilisé sur l'accueil (main.js) et sur la page calendrier-avent.html (avent.js). À charger après offres.js.
(function () {
  "use strict";
  var C = window.FREYAGE;
  if (!C || !C.offres || !window.FreyOffres) return;
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var jourMois = FreyOffres.jourMois;

  // Période de mise en avant de la carte cadeau en cours (config.js, carteCadeau.periodes), avec la date de fin de la fête.
  function periodeCadeau(jour) {
    jour = jour || FreyOffres.aujourdhui();
    var periodes = (C.carteCadeau && C.carteCadeau.periodes) || [];
    var p = periodes.filter(function (p) { return p.debut <= jour && jour <= p.fin; })[0] || null;
    if (p) p.finNom = periodes.filter(function (q) { return q.nom === p.nom && q.fin >= p.fin; })
      .reduce(function (fin, q) { return q.fin > fin ? q.fin : fin; }, p.fin);
    return p;
  }
  var semaines = function () { return C.offres.liste.filter(function (o) { return o.semaine; }); };
  // Semaine du calendrier de l'Avent en cours (offre « demande » ouverte aujourd'hui), ou null.
  function semaineAvent(jour) {
    jour = jour || FreyOffres.aujourdhui();
    return semaines().filter(function (o) { return o.demande.debut <= jour && jour <= o.demande.fin; })[0] || null;
  }
  // Le calendrier est-il terminé (dernière semaine passée) ?
  function aventTermine(jour) {
    jour = jour || FreyOffres.aujourdhui();
    var s = semaines();
    return s.length > 0 && s.every(function (o) { return o.demande.fin < jour; });
  }

  // Remplit opt.avent (cases) et opt.grille (cartes). opt.rdv : lien du formulaire (« #rdv » sur l'accueil,
  // « index.html#rdv » ailleurs) ; opt.calendrier : lien vers la page du calendrier (facultatif) ;
  // opt.sansCarteCadeau : pas de carte « Cartes cadeaux » (l'accueil en parle déjà dans sa section Carte cadeau) ;
  // opt.sansAventTermine : le calendrier de l'Avent disparaît une fois terminé.
  // Renvoie true si des offres sont affichées aujourd'hui.
  function bloc(opt) {
    var jour = FreyOffres.aujourdhui();
    var actives = FreyOffres.actives(jour);
    var A = C.offres.affichage;
    if (!actives.length || !(A.debut <= jour && jour <= A.fin)) return false;
    var rdv = opt.rdv || "index.html#rdv";
    var page = rdv.replace(/#.*$/, "");
    var periode = periodeCadeau(jour);
    var trouver = function (nom) {
      var r = null;
      C.prestations.forEach(function (cat) { cat.items.forEach(function (it) { if (it.nom === nom) r = it; }); });
      return r;
    };
    var lignesPrix = function (o) {
      // Prestations nommées, ou celles des catégories visées (au-delà de 4, la description suffit).
      var noms = o.prestations || [];
      if (!noms.length && o.categories) C.prestations.forEach(function (cat) {
        if (o.categories.indexOf(cat.id) !== -1) cat.items.forEach(function (it) { if (!it.lien) noms.push(it.nom); });
      });
      if (noms.length > 4) return "";
      return noms.map(function (nom) {
        var it = trouver(nom);
        if (!it) return "";
        var r = FreyOffres.prixReduit(it.prix, o.remise);
        return "<li><span>" + esc(nom) + "</span><span><s>" + esc(it.prix) + "</s> " + (r !== null ? r + " €" : "−" + o.remise + " %") + "</span></li>";
      }).join("");
    };
    var lien = function (o) {
      if (o.carteCadeau) return '<a class="btn btn-small" href="carte-cadeau.html">Offrir une carte cadeau</a>';
      var nom = (o.prestations || [])[0];
      return '<a class="btn btn-small" href="' + page + (nom && o.prestations.length === 1 ? "?prestation=" + encodeURIComponent(nom) : "") + '#rdv">Demander un rendez-vous</a>';
    };
    var carte = function (o, classe, titre) {
      return '<article class="offre ' + (classe || "") + '"><p class="offre-remise">' + (o.remise ? "−" + o.remise + " %" : "🎁") + "</p><h3>" + esc(titre || o.nom) + "</h3>" +
        (o.quoi ? '<p class="offre-quoi">' + esc(o.quoi) + "</p>" : "") +
        (lignesPrix(o) ? '<ul class="offre-prix">' + lignesPrix(o) + "</ul>" : "") +
        '<p class="offre-condition">' + esc(o.carteCadeau ? "Jusqu'au " + jourMois(o.demande.fin) + ", la carte garde toute sa valeur" : FreyOffres.condition(o).replace(/^./, function (c) { return c.toUpperCase(); })) + ".</p>" + lien(o) + "</article>";
    };
    // Calendrier de l'Avent : semaines passées, semaine en cours dévoilée, semaines à venir en surprise.
    var s = opt.sansAventTermine && aventTermine(jour) ? [] : semaines();
    var enCours = semaineAvent(jour);
    if (opt.avent) opt.avent.innerHTML = s.length ? '<p class="avent-titre">Calendrier de l\'Avent : une offre différente chaque semaine</p><ol class="avent-cases">' + s.map(function (o) {
      var etat = o === enCours ? "avent-ouverte" : o.demande.fin < jour ? "avent-passee" : "avent-fermee";
      var dates = jourMois(o.demande.debut).replace(/ \S+$/, "") + "–" + jourMois(o.demande.fin);
      return '<li class="' + etat + '"><span class="avent-num">' + o.semaine + '</span><span class="avent-dates">' + esc(dates) + "</span><span class=\"avent-quoi\">" +
        (etat === "avent-fermee" ? "Surprise 🎁" : esc(o.quoi)) + "</span></li>";
    }).join("") + "</ol>" + (opt.calendrier && !aventTermine(jour) ? '<p class="avent-lien"><a href="' + opt.calendrier + '">Voir le calendrier de l\'Avent</a></p>' : "") : "";
    var cartes = [];
    if (enCours) cartes.push(carte(enCours, "offre-semaine", "Offre de la semaine"));
    actives.filter(function (o) { return !o.semaine; }).forEach(function (o) { cartes.push(carte(o)); });
    if (periode && periode.remise && !opt.sansCarteCadeau && !(enCours && enCours.carteCadeau)) {
      cartes.push('<article class="offre"><p class="offre-remise">−' + periode.remise + ' %</p><h3>Cartes cadeaux</h3><p class="offre-quoi">Vous payez 45 €, vous offrez 50 € de beauté</p><p class="offre-condition">Jusqu\'au ' + esc(jourMois(periode.finNom)) + '. La carte garde toute sa valeur.</p><a class="btn btn-small" href="carte-cadeau.html">Offrir une carte cadeau</a></article>');
    }
    if (opt.grille) opt.grille.innerHTML = cartes.join("");
    return true;
  }

  FreyOffres.periodeCadeau = periodeCadeau;
  FreyOffres.semaineAvent = semaineAvent;
  FreyOffres.aventTermine = aventTermine;
  FreyOffres.bloc = bloc;
})();
