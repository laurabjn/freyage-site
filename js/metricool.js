// Mesure d'audience Metricool : visites et pages vues, sans cookies ni stockage sur l'appareil.
// Les chiffres s'affichent dans Metricool, à côté des réseaux sociaux. L'identifiant du compte
// est dans l'attribut data-metricool de la balise qui charge ce fichier.
(function () {
  "use strict";
  var balise = document.currentScript;
  var hash = balise && balise.getAttribute("data-metricool");
  if (!hash) return;
  var s = document.createElement("script");
  s.src = "https://tracker.metricool.com/resources/be.js";
  s.async = true;
  s.onload = function () {
    if (window.beTracker) window.beTracker.t({ hash: hash });
  };
  document.head.appendChild(s);
})();
