// Page Prestations : la carte complète, chaque ligne menant au formulaire de demande.
(function () {
  "use strict";
  var C = window.FREYAGE;
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  function fmtDuree(min) {
    var h = Math.floor(min / 60), m = min % 60;
    if (!h) return m + " min";
    return h + " h" + (m ? " " + String(m).padStart(2, "0") : "");
  }

  // Une page dédiée n'affiche que sa catégorie, ex. data-categorie="soins".
  var carte = document.getElementById("carte");
  var seule = carte.dataset.categorie;
  var categories = C.prestations.filter(function (cat) { return !seule || cat.id === seule; });
  // Page Prestations (toutes les catégories) : chaque catégorie est repliée sur une ligne
  // (nom, lieu, prix de départ) et s'ouvre quand on la touche ; les descriptions des prestations
  // sont repliées derrière « Détails ». Les pages dédiées gardent leur carte ouverte.
  var replie = !seule;

  // Description d'une prestation : sous le nom, ou derrière « Détails » sur la page Prestations
  // (les suppléments gardent leur description courte, toujours visible).
  function detail(texte) {
    return replie ? '<details class="carte-det"><summary>Détails</summary><p>' + esc(texte) + "</p></details>" : "<small>" + esc(texte) + "</small>";
  }

  // « dès 55 € » : le plus petit prix de la catégorie (suppléments exclus).
  function prixDepart(cat) {
    var n = cat.items.map(function (it) { var m = String(it.prix).match(/\d+/); return m ? +m[0] : null; })
      .filter(function (x) { return x !== null; });
    if (n.length) return "dès " + Math.min.apply(null, n) + " €";
    var m = String(cat.note || "").match(/\d+/);
    return m ? "sur mesure, dès " + m[0] + " €" : "";
  }

  // Suppléments de la catégorie (ongles), à ajouter dans le formulaire de demande.
  function supplements(cat) {
    if (!cat.supplements || !cat.supplements.length) return "";
    return '<h3 class="carte-sous-titre">Suppléments</h3><ul class="carte-list carte-supplements">' + cat.supplements.map(function (x) {
      return '<li><span class="carte-nom">' + esc(x.nom) + (x.description ? "<small>" + esc(x.description) + "</small>" : "") + '</span><span class="carte-duree">' + (x.duree ? "+" + fmtDuree(x.duree) + (x.parOngle ? " / ongle" : "") : "") + '</span><span class="carte-prix">' + esc(x.prix) + "</span></li>";
    }).join("") + "</ul>";
  }

  carte.innerHTML = categories.map(function (cat) {
    var liste = cat.items.length ? '<ul class="carte-list">' + cat.items.map(function (it) {
      var attrs = it.lien
        ? 'href="' + esc(it.lien) + '"'
        : 'href="index.html?prestation=' + esc(encodeURIComponent(it.nom)) + (cat.apercu ? "&amp;apercu=" + esc(cat.id) : "") + '#rdv" aria-label="Demander : ' + esc(it.nom) + '"';
      var o = !it.lien && window.FreyOffres ? FreyOffres.pour(it.nom, cat.id, []) : null;
      var reduit = o ? FreyOffres.prixReduit(it.prix, o.remise) : null;
      var prix = o ? (reduit !== null ? "<s>" + esc(it.prix) + "</s> " + reduit + " €" : esc(it.prix)) + '<small class="offre-badge" title="' + esc(o.nom + " : " + FreyOffres.condition(o)) + '">−' + o.remise + " % · " + esc(o.nom) + "</small>" : esc(it.prix);
      // Sur la page Prestations, « Détails » se place sous la ligne : un lien ne peut pas contenir de bouton.
      return "<li><a " + attrs + '><span class="carte-nom">' + esc(it.nom.replace(cat.categorie + " : ", "")) + (it.description && !replie ? detail(it.description) : "") + '</span><span class="carte-duree">' + fmtDuree(it.duree) + '</span><span class="carte-prix">' + prix + "</span></a>" + (it.description && replie ? detail(it.description) : "") + "</li>";
    }).join("") + "</ul>" + supplements(cat) : '<p class="carte-note' + (cat.noteAvant ? " carte-note-avant" : "") + '">' + esc(cat.note || "") + (cat.noteLien ? ' <a ' + (cat.noteAvant ? 'class="btn btn-small" ' : "") + 'href="' + esc(cat.noteLien.href) + '">' + esc(cat.noteLien.texte) + "</a>" : "") + "</p>";
    var lieu = cat.lieu ? cat.lieuTexte || "À " + C.lieux[cat.lieu].ville : "";
    var mention = cat.mention ? '<p class="carte-mention">' + esc(cat.mention) + "</p>" : "";
    if (replie) {
      var resume = [lieu, prixDepart(cat)].filter(Boolean).join(" · ");
      resume = resume.charAt(0).toUpperCase() + resume.slice(1);
      return '<details class="carte-cat carte-pli" id="' + esc(cat.id) + '"><summary class="carte-tete"><h2 class="carte-titre">' + esc(cat.categorie) + "</h2>" +
        (resume ? '<span class="carte-resume">' + esc(resume) + "</span>" : "") + "</summary>" +
        '<div class="carte-corps"><div class="carte-intro"><p class="carte-desc">' + esc(cat.description) + "</p>" + mention +
        (cat.page ? '<p class="carte-plus"><a href="' + esc(cat.page) + '">En savoir plus</a></p>' : "") + "</div>" +
        '<div class="carte-listes">' + liste + "</div></div></details>";
    }
    return '<article class="carte-cat" id="' + esc(cat.id) + '"><div class="carte-intro"><h2 class="carte-titre">' + esc(cat.categorie) + "</h2>" +
      (lieu ? '<p class="carte-lieu"><a href="acces.html">' + esc(lieu) + "</a></p>" : "") +
      "<p>" + esc(cat.description) + "</p>" + mention + "</div>" + liste + "</article>";
  }).join("");

  // Lien vers une catégorie (ex. prestations.html#ongles) : elle s'ouvre.
  // (Rien à faire quand _outils/generer-html.js écrit la carte dans le HTML.)
  if (replie && window.addEventListener) {
    var ouvrir = function () {
      var cible = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (cible && cible.tagName === "DETAILS") cible.open = true;
    };
    ouvrir();
    window.addEventListener("hashchange", ouvrir);
  }
})();
