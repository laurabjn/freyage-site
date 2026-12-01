// Page calendrier-avent.html : cases du calendrier et offres en cours (js/offres-bloc.js),
// ou un message une fois la période des offres passée.
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var avent = $("#avent"), grille = $("#offres-grille");
  if (!avent || !window.FreyOffres || !FreyOffres.bloc) return;
  var affiche = FreyOffres.bloc({ avent: avent, grille: grille, rdv: "index.html#rdv" });
  $("#avent-attente").hidden = true;
  if (!affiche) {
    $("#avent-offres").hidden = true;
    $("#avent-fini").hidden = false;
  } else if (FreyOffres.aventTermine()) {
    $("#avent-termine").hidden = false;
  }
})();
