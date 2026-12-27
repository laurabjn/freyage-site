// Thème de saison : couleurs et décorations pendant les périodes de config.js (themes).
(function () {
  "use strict";
  var C = window.FREYAGE;
  if (!C || !C.themes) return;
  var d = new Date();
  var jour = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  var theme = C.themes.filter(function (t) { return t.debut <= jour && jour <= t.fin; })[0];
  // Sans fête en cours : la saison (dates « mois-jour », l'hiver passe d'une année à l'autre).
  var md = jour.slice(5);
  var saisons = C.saisons || [];
  if (!theme) theme = saisons.filter(function (s) {
    return s.debut <= s.fin ? s.debut <= md && md <= s.fin : md >= s.debut || md <= s.fin;
  })[0];

  // Aperçu : ajouter ?theme=noel (ou nouvel-an, saint-valentin, fete-des-meres, halloween, printemps, ete, automne, hiver) à l'adresse.
  // Le choix est gardé pendant la visite ; ?theme=aucun revient à la normale.
  var apercu = (location.search.match(/[?&]theme=([a-z-]+)/) || [])[1];
  try {
    if (apercu) sessionStorage.setItem("freyage-theme", apercu);
    else apercu = sessionStorage.getItem("freyage-theme");
  } catch (e) { /* stockage indisponible : l'aperçu vaut pour cette page seulement */ }
  if (apercu === "aucun") theme = null;
  else if (apercu) theme = C.themes.concat(saisons).filter(function (t) { return t.id === apercu; })[0] || theme;
  if (!theme) return;
  document.documentElement.setAttribute("data-theme", theme.id);

  var FORMES = {
    etoile: '<path d="M10 0C10.6 6.5 13.5 9.4 20 10 13.5 10.6 10.6 13.5 10 20 9.4 13.5 6.5 10.6 0 10 6.5 9.4 9.4 6.5 10 0Z"/>',
    coeur: '<path d="M10 18C4 13.5 0 10.3 0 6.1 0 2.8 2.5.5 5.4.5 7.4.5 9 1.6 10 3.2 11 1.6 12.6.5 14.6.5 17.5.5 20 2.8 20 6.1 20 10.3 16 13.5 10 18Z"/>',
    fleur: '<circle cx="10" cy="4.2" r="3.6"/><circle cx="15.5" cy="8.2" r="3.6"/><circle cx="13.4" cy="14.8" r="3.6"/><circle cx="6.6" cy="14.8" r="3.6"/><circle cx="4.5" cy="8.2" r="3.6"/>',
    flocon: '<circle cx="10" cy="10" r="10"/>',
    petale: '<path d="M10 0C15 5 15 15 10 20 5 15 5 5 10 0Z"/>',
    lune: '<path d="M13 1A9.5 9.5 0 1 0 19 15 7.5 7.5 0 1 1 13 1Z"/>',
    feuille: '<path d="M10 0C17 5 18 13 10.6 18.5V20H9.4V18.5C2 13 3 5 10 0Z"/>',
    soleil: '<circle cx="10" cy="10" r="4.6"/><g><rect x="9.1" y="0" width="1.8" height="3.6" rx=".9"/><rect x="9.1" y="16.4" width="1.8" height="3.6" rx=".9"/><rect x="0" y="9.1" width="3.6" height="1.8" rx=".9"/><rect x="16.4" y="9.1" width="3.6" height="1.8" rx=".9"/></g><g transform="rotate(45 10 10)"><rect x="9.1" y="0" width="1.8" height="3.6" rx=".9"/><rect x="9.1" y="16.4" width="1.8" height="3.6" rx=".9"/><rect x="0" y="9.1" width="3.6" height="1.8" rx=".9"/><rect x="16.4" y="9.1" width="3.6" height="1.8" rx=".9"/></g>',
    feu: '<circle cx="10" cy="10" r="1.7"/><g><rect x="9.35" y="2.4" width="1.3" height="4.6" rx=".65"/><rect x="9.35" y="13" width="1.3" height="4.6" rx=".65"/><rect x="2.4" y="9.35" width="4.6" height="1.3" rx=".65"/><rect x="13" y="9.35" width="4.6" height="1.3" rx=".65"/></g><g transform="rotate(45 10 10)"><rect x="9.4" y="4.2" width="1.2" height="2.8" rx=".6"/><rect x="9.4" y="13" width="1.2" height="2.8" rx=".6"/><rect x="4.2" y="9.4" width="2.8" height="1.2" rx=".6"/><rect x="13" y="9.4" width="2.8" height="1.2" rx=".6"/><circle cx="10" cy="1.9" r="1.1"/><circle cx="10" cy="18.1" r="1.1"/><circle cx="1.9" cy="10" r="1.1"/><circle cx="18.1" cy="10" r="1.1"/></g>',
    confetti: '<rect x="6.5" y="2" width="7" height="16" rx="1"/>',
    losange: '<path d="M10 0 15.5 10 10 20 4.5 10Z"/>',
    serpentin: '<path d="M6 1.5c5.5 1.8 5.5 6.2 0 8.5s-5.5 6.7 0 8.5l1.4-1.6c-3.2-1.3-3.2-4.1 1-5.6 6.8-2.6 6.8-8.4 0-11.4z"/>',
    cristal: '<rect x="9.1" y="0" width="1.8" height="20" rx=".9"/><rect x="9.1" y="0" width="1.8" height="20" rx=".9" transform="rotate(60 10 10)"/><rect x="9.1" y="0" width="1.8" height="20" rx=".9" transform="rotate(120 10 10)"/><circle cx="10" cy="10" r="2.4"/>'
  };
  // Symbole fixe, et élément qui tombe (ou monte) en haut de l'accueil.
  var REGLAGES = {
    noel: { symbole: "etoile", chute: "flocon", sens: "chute" },
    // Confettis de plusieurs formes, et petits feux d'artifice qui scintillent sur les fonds foncés.
    "nouvel-an": { symbole: "feu", chute: ["confetti", "etoile", "losange", "serpentin"], sens: "chute", nuit: "feu", taille: 1.6, guirlande: false },
    "saint-valentin": { symbole: "coeur", chute: "coeur", sens: "monte" },
    "fete-des-meres": { symbole: "fleur", chute: "petale", sens: "chute" },
    printemps: { symbole: "fleur", chute: "petale", sens: "chute", guirlande: false },
    ete: { symbole: "soleil", chute: "etoile", sens: "monte", guirlande: false },
    automne: { symbole: "feuille", chute: "feuille", sens: "chute", taille: 1.8, guirlande: false },
    hiver: { symbole: "cristal", chute: "flocon", sens: "chute", nuit: "cristal", guirlande: false },
    halloween: { symbole: "lune", chute: "etoile", sens: "monte", nuit: "etoile", taille: .9, guirlande: false }
  };
  var r = REGLAGES[theme.id];
  if (!r) return;
  var svg = function (forme, taille, style) {
    return '<svg viewBox="0 0 20 20" width="' + taille + '" height="' + taille + '"' + (style ? ' style="' + style + '"' : "") + ' aria-hidden="true" focusable="false">' + FORMES[forme] + "</svg>";
  };
  var icone = function (taille) { return '<span class="saison-icone">' + svg(r.symbole, taille) + "</span>"; };

  // Positions fixes (en %), tailles (px) et décalages d'animation (s).
  var PARTOUT = [
    [6, 14, 22, 0], [14, 72, 14, 1.2], [24, 30, 10, 2.1], [33, 88, 18, .6], [44, 10, 12, 1.8],
    [52, 64, 9, 2.6], [61, 22, 16, .3], [70, 82, 12, 1.5], [78, 40, 20, 2.3], [86, 12, 11, .9],
    [92, 70, 17, 1.9], [97, 34, 10, 2.8], [39, 48, 8, 3.1], [67, 56, 9, 1.1]
  ];
  // Sur fond clair : seulement dans les marges, pour ne pas passer derrière le texte.
  var BORDS = [[4, 18, 20, 0], [7, 62, 12, 1.2], [3, 88, 9, 2.1], [95, 14, 14, .6], [93, 52, 20, 1.8], [97, 82, 10, 2.6]];
  // Éléments qui tombent : position (%), taille (px), durée et décalage (s).
  var CHUTE = [
    [3, 10, 11, -2], [9, 7, 14, -9], [15, 12, 12, -5], [21, 6, 16, -12], [27, 9, 13, -1], [33, 14, 15, -7],
    [39, 7, 12, -10], [45, 11, 17, -4], [51, 8, 13, -13], [57, 13, 14, -6], [63, 6, 12, -3], [69, 10, 16, -11],
    [75, 8, 13, -8], [81, 12, 15, -2], [87, 7, 12, -6], [93, 11, 14, -10], [98, 8, 16, -4], [48, 6, 18, -15]
  ];

  function calque(classe, html) {
    var c = document.createElement("div");
    c.className = "deco-saison " + classe;
    c.setAttribute("aria-hidden", "true");
    c.innerHTML = html;
    return c;
  }
  function scintiller(conteneur, liste, classe, forme) {
    if (!conteneur) return;
    if (classe) conteneur.classList.add(classe);
    conteneur.insertBefore(calque(liste === BORDS ? "marges" : "", liste.map(function (p) {
      return svg(forme || r.symbole, p[2], "left:" + p[0] + "%;top:" + p[1] + "%;animation-delay:" + p[3] + "s");
    }).join("")), conteneur.firstChild);
  }

  // Haut de l'accueil : éléments qui tombent, plus quelques symboles qui scintillent.
  var hero = document.querySelector(".hero");
  if (hero) {
    hero.insertBefore(calque(r.sens, CHUTE.map(function (p, i) {
      var forme = Array.isArray(r.chute) ? r.chute[i % r.chute.length] : r.chute;
      return svg(forme, Math.round(p[1] * (r.taille || 1)), "left:" + p[0] + "%;animation-duration:" + p[2] + "s;animation-delay:" + p[3] + "s;--x:" + (i % 2 ? 40 : -40) + "px");
    }).join("")), hero.firstChild);
    scintiller(hero, PARTOUT.slice(0, 8), null, r.nuit);
  }
  // Sections foncées et pied de page, sur toutes les pages.
  Array.prototype.forEach.call(document.querySelectorAll(".section-dark, .site-footer"), function (el) {
    scintiller(el, PARTOUT, "avec-deco", r.nuit);
  });
  // Marges des pages et de la section Carte cadeau mise en avant (grands écrans).
  var principal = document.querySelector("main");
  if (principal && !hero) scintiller(principal, BORDS, "avec-deco");
  scintiller(document.querySelector(".cadeau-en-avant"), BORDS, "avec-deco");

  // Guirlande sous l'en-tête (en CSS) et symboles : à côté du nom, des titres et dans le bandeau.
  var entete = document.querySelector(".site-header");
  if (entete && r.guirlande !== false) entete.classList.add("guirlande");
  var marque = document.querySelector(".brand");
  if (marque) marque.insertAdjacentHTML("beforeend", icone(14));
  Array.prototype.forEach.call(document.querySelectorAll(".eyebrow"), function (el) {
    el.insertAdjacentHTML("beforeend", icone(13));
  });
  var lien = document.querySelector("#bandeau-cadeau:not([hidden]) a");
  if (lien) {
    lien.insertAdjacentHTML("beforebegin", icone(12));
    lien.insertAdjacentHTML("afterend", icone(12));
  }
})();

// Fenêtre « Bonne année » (voeux dans config.js) : une seule fois par visiteur, entre les dates prévues.
(function () {
  "use strict";
  var V = window.FREYAGE && window.FREYAGE.voeux;
  if (!V) return;
  var d = new Date();
  var jour = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  var apercu = /[?&]voeux(=|&|$)/.test(location.search);
  var cle = "freyage-voeux-" + V.debut.slice(0, 4);
  var dejaVue = false;
  try { dejaVue = localStorage.getItem(cle) === "1"; } catch (e) { /* stockage indisponible */ }
  if (!apercu && (jour < V.debut || jour > V.fin || dejaVue)) return;

  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var FEU = '<circle cx="10" cy="10" r="1.7"/><g><rect x="9.35" y="2.4" width="1.3" height="4.6" rx=".65"/><rect x="9.35" y="13" width="1.3" height="4.6" rx=".65"/><rect x="2.4" y="9.35" width="4.6" height="1.3" rx=".65"/><rect x="13" y="9.35" width="4.6" height="1.3" rx=".65"/></g><g transform="rotate(45 10 10)"><rect x="9.4" y="4.2" width="1.2" height="2.8" rx=".6"/><rect x="9.4" y="13" width="1.2" height="2.8" rx=".6"/><rect x="4.2" y="9.4" width="2.8" height="1.2" rx=".6"/><rect x="13" y="9.4" width="2.8" height="1.2" rx=".6"/><circle cx="10" cy="1.9" r="1.1"/><circle cx="10" cy="18.1" r="1.1"/><circle cx="1.9" cy="10" r="1.1"/><circle cx="18.1" cy="10" r="1.1"/></g>';
  // Petits feux d'artifice qui scintillent : position (%), taille (px), décalage (s).
  var FEUX = [[12, 10, 26, 0], [86, 21, 16, 1.1], [16, 30, 12, 2], [86, 95, 20, .5], [14, 95, 14, 1.6], [50, 97, 10, 2.4]];
  var rdv = document.getElementById("rdv") ? "#rdv" : "index.html#rdv";

  function ouvrir() {
    var avant = document.activeElement;
    var fond = document.createElement("div");
    fond.className = "voeux";
    fond.innerHTML = '<div class="voeux-carte" role="dialog" tabindex="-1" aria-modal="true" aria-labelledby="voeux-titre" aria-describedby="voeux-texte">' +
      '<div class="deco-saison" aria-hidden="true">' + FEUX.map(function (p) {
        return '<svg viewBox="0 0 20 20" width="' + p[2] + '" height="' + p[2] + '" style="left:' + p[0] + "%;top:" + p[1] + "%;animation-delay:" + p[3] + 's" focusable="false">' + FEU + "</svg>";
      }).join("") + "</div>" +
      '<button type="button" class="voeux-fermer" aria-label="Fermer">×</button>' +
      '<img class="voeux-logo" src="assets/logo-mark.png" alt="" width="110" height="82">' +
      '<h2 id="voeux-titre">' + esc(V.titre) + "</h2>" +
      '<p id="voeux-texte">' + esc(V.texte) + "</p>" +
      '<p class="voeux-signature">' + esc(V.signature) + "</p>" +
      '<div class="voeux-actions"><a class="btn btn-gold" href="' + rdv + '">Prendre rendez-vous</a>' +
      '<button type="button" class="btn-back voeux-ok">Fermer</button></div></div>';
    document.body.appendChild(fond);
    document.documentElement.classList.add("voeux-ouvert");
    try { localStorage.setItem(cle, "1"); } catch (e) { /* stockage indisponible */ }

    var carte = fond.firstChild;
    function fermer() {
      document.removeEventListener("keydown", clavier);
      fond.remove();
      document.documentElement.classList.remove("voeux-ouvert");
      if (avant && avant.focus) avant.focus();
    }
    function clavier(e) {
      if (e.key === "Escape") { fermer(); return; }
      if (e.key !== "Tab") return;
      // La touche Tab reste dans la fenêtre.
      var f = carte.querySelectorAll("a, button");
      var premier = f[0], dernier = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === premier || document.activeElement === carte)) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
    }
    document.addEventListener("keydown", clavier);
    fond.addEventListener("click", function (e) {
      if (e.target === fond || e.target.closest(".voeux-fermer, .voeux-ok, .voeux-actions a")) fermer();
    });
    carte.focus();
  }
  // Un court délai, pour laisser la page s'afficher d'abord.
  setTimeout(ouvrir, apercu ? 300 : 1500);
})();
