/*
 * FREYAGE : tout ce que vous avez à modifier se trouve dans ce fichier.
 * `demo: true` affiche un bandeau « Aperçu » en haut de l'accueil.
 * Après un changement de prestations, de tarifs ou de coordonnées : node _outils/generer-html.js
 */
window.FREYAGE = {
  demo: false,

  // Maintenance : actif: true envoie les visiteurs sur maintenance.html (les mentions légales et les CGV restent accessibles).
  // retour : texte facultatif, ex. "ce soir vers 20 h" affiche « Retour prévu : ce soir vers 20 h. »
  // Pendant la maintenance, ajouter ?apercu=site à l'adresse pour voir le site (valable pendant la visite).
  // Pour voir la page sans l'allumer : maintenance.html?apercu=maintenance
  maintenance: { actif: false, retour: "" },

  // Bandeau d'annonce en haut de toutes les pages (js/haut.js), affiché jusqu'au jour « fin » inclus.
  // Pour l'enlever plus tôt : annonce: null
  // Annonce du déménagement retirée le 18/12/2026 à la demande de Laura.
  annonce: null,

  contact: {
    telephone: "06 99 11 78 38",
    email: "contact@freyage.fr",
    reseaux: [
      { nom: "Instagram", compte: "@freyage_beauty", url: "https://www.instagram.com/freyage_beauty" },
      { nom: "TikTok", compte: "@freyage1", url: "https://www.tiktok.com/@freyage1" },
      { nom: "Facebook", compte: "FreyAge", url: "https://www.facebook.com/profile.php?id=61594013965412" }
    ]
  },

  // Adresses, rattachées aux catégories de prestations par leur clé (lieu: "merignac").
  // annuaires : liens des fiches de l'établissement sur les annuaires (PagesJaunes, Mariages.net…),
  // repris dans les données pour Google (sameAs). Après un ajout : node _outils/generer-html.js
  lieux: {
    merignac: { ville: "Mérignac", adresse: "6 rue du Plantey, 33700 Mérignac", prestations: "Maquillage, cours, soins du visage et ongles", annuaires: ["https://www.mariages.net/esthetique-coiffure-mariage/freyage--e443843"] },
    bruges: { ville: "Bruges", adresse: "39 rue du Réduit, 33520 Bruges", prestations: "Plasma froid et soins du visage", annuaires: ["https://www.pagesjaunes.fr/pros/65621662"] }
  },

  // Carte cadeau : montant minimum, et date jusqu'à laquelle l'accueil la met en avant (bandeau et section remontée).
  // Pour une autre période, changez simplement la date ; supprimez-la pour tout arrêter.
  // Parrainage : réduction en euros pour la filleule (nouvelle cliente) et pour sa marraine.
  parrainage: { reduction: 10 },

  // Fenêtre « Bonne année » : montrée une seule fois par visiteur, entre ces dates (incluses).
  // Aperçu à tout moment : ajouter ?voeux à l'adresse. Pour l'arrêter : retirer ce bloc.
  voeux: {
    debut: "2027-01-01",
    fin: "2027-01-10",
    titre: "Bonne année 2027 !",
    texte: "Merci pour votre confiance en 2026. Je vous souhaite une très belle année, pleine de beaux moments et de beaux projets. Au plaisir de prendre soin de vous très vite !",
    signature: "Laura, FreyAge"
  },

  // Thèmes de saison : décorations du site entre ces dates (incluses).
  themes: [
    { id: "noel", debut: "2026-11-01", fin: "2026-12-26" },
    { id: "nouvel-an", debut: "2026-12-27", fin: "2027-01-03" },
    { id: "saint-valentin", debut: "2027-02-01", fin: "2027-02-14" },
    { id: "fete-des-meres", debut: "2027-05-10", fin: "2027-05-30" },
    { id: "halloween", debut: "2027-10-15", fin: "2027-10-31" }
  ],
  // Saisons : une semaine au changement de saison, si aucun thème de fête n'est en cours.
  // Dates « mois-jour », valables chaque année. L'hiver est décalé après le Nouvel An.
  saisons: [
    { id: "printemps", debut: "03-20", fin: "03-26" },
    { id: "ete", debut: "06-21", fin: "06-27" },
    { id: "automne", debut: "09-23", fin: "09-29" },
    { id: "hiver", debut: "01-04", fin: "01-10" }
  ],

  // Offres temporaires : une seule réduction par rendez-vous (pas de cumul avec la fidélité ni le parrainage).
  // « rdv » : pour un rendez-vous entre ces dates. « demande » : pour une demande envoyée entre ces dates,
  // rendez-vous jusqu'à « rdvFin ». Prix arrondis à l'euro inférieur. Pour arrêter une offre : retirer sa ligne.
  offres: {
    titre: "Offres de fin d'année",
    affichage: { debut: "2026-12-01", fin: "2026-12-31" },
    liste: [
      { nom: "Maquillage de fêtes", remise: 15, prestations: ["Maquillage soir", "Maquillage sophistiqué"], rdv: { debut: "2026-12-15", fin: "2026-12-31" } },
      { nom: "Calendrier de l'Avent", semaine: 1, quoi: "Cours d'auto-maquillage", remise: 15, categories: ["cours-ateliers"], demande: { debut: "2026-12-01", fin: "2026-12-07" }, rdvFin: "2027-01-31" },
      { nom: "Calendrier de l'Avent", semaine: 2, quoi: "Plasma froid, toutes les zones", remise: 15, categories: ["plasma-froid"], demande: { debut: "2026-12-08", fin: "2026-12-14" }, rdvFin: "2027-01-31" },
      { nom: "Calendrier de l'Avent", semaine: 3, quoi: "Maquillage jour, invitée et shooting photo", remise: 15, prestations: ["Maquillage jour", "Maquillage invitée", "Maquillage shooting photo"], demande: { debut: "2026-12-15", fin: "2026-12-20" }, rdvFin: "2027-01-31" },
      { nom: "Calendrier de l'Avent", semaine: 4, quoi: "Cartes cadeaux à −15 % au lieu de −10 %", carteCadeau: true, demande: { debut: "2026-12-21", fin: "2026-12-24" } }
    ]
  },

  carteCadeau: {
    minimum: 20,
    // Minimum réglé sur le lien Stripe : avec une remise, le montant payé ne peut pas descendre en dessous.
    minimumStripe: 20,
    // Périodes de mise en avant sur l'accueil (bandeau et section remontée), du premier au dernier jour inclus.
    // remise : pourcentage retiré du prix payé, la carte garde sa valeur ; 0 pour une simple mise en avant.
    // Ajoutez une ligne pour une nouvelle fête, supprimez-en une pour l'annuler.
    periodes: [
      { nom: "Noël", debut: "2026-11-01", fin: "2026-12-20", remise: 10 },
      // Calendrier de l'Avent, semaine 4 : −15 % les derniers jours.
      { nom: "Noël", debut: "2026-12-21", fin: "2026-12-24", remise: 15 },
      { nom: "Saint-Valentin", debut: "2027-02-01", fin: "2027-02-14", remise: 10 },
      { nom: "Fête des mères", debut: "2027-05-10", fin: "2027-05-30", remise: 10 }
    ],
    // Prestations dont le prix est proposé en un clic sur la page Carte cadeau.
    suggestions: ["Maquillage jour", "Soin du visage personnalisé", "Cours d'auto-maquillage, formule 1"]
  },

  // Liens de paiement Stripe.
  paiement: {
    carteCadeau: "https://buy.stripe.com/28EaEZ1qpgys5USdE3gjC03",
    acompte: "https://buy.stripe.com/7sY6oJgljdmggzw57xgjC01",
    prestation: "https://buy.stripe.com/eVqfZj3yx3LG3MKfMbgjC02"
  },

  // Plages d'ouverture, non affichées : elles déterminent les jours et les moments proposés dans le formulaire.
  // 0 = dimanche, 1 = lundi… 6 = samedi. [] = fermé.
  horaires: {
    1: [["09:00", "12:30"], ["14:00", "18:30"]],
    2: [["09:00", "12:30"], ["14:00", "18:30"]],
    3: [["09:00", "12:30"], ["14:00", "18:30"]],
    4: [["09:00", "12:30"], ["14:00", "18:30"]],
    5: [["09:00", "12:30"], ["14:00", "18:30"]],
    6: [["09:00", "12:30"], ["14:00", "18:30"]],
    0: []
  },

  rdv: {
    // Adresse du service qui reçoit les demandes de rendez-vous et de contact (ex. https://formspree.io/f/xxxxxxx).
    // Vide : la demande s'ouvre dans la messagerie du visiteur, vers contact.email.
    endpoint: "https://formspree.io/f/myeeogyb",
    // Clé de site Cloudflare Turnstile (anti-robot). Vide : pas de vérification. La clé secrète va dans Formspree, jamais ici.
    turnstile: "0x4AAAAAAF-qG9sLn3mLL1vT",
    delaiMinHeures: 48,  // délai minimum avant un rendez-vous
    horizonJours: 60,    // réservation possible jusqu'à X jours à l'avance
    // Agenda Google lu par le site : ses plages occupées retirent les jours et les moments où la prestation ne tient plus.
    // La clé est publique par nature : elle est limitée à freyage.fr dans Google Cloud.
    agenda: {
      id: "44e31da757e71b9a7b295971c2e1ae1d1b0d3d7b61e09cced3e622dc2ccc9aa8@group.calendar.google.com",
      cle: "AIzaSyBLkOuSARwqDIfJ9WhAiTO9m9rsdVpYNfs"
    },
    tamponMinutes: 35,   // pause minimale entre deux rendez-vous
    fermetures: []       // jours de fermeture, ex. ["2026-12-25", "2027-01-01"]
  },

  /*
   * duree en minutes ; prix affiché tel quel ; description facultative.
   * Un prix qui ne commence pas par un chiffre (« de 50 € à 150 € », « Sur devis ») se règle par un acompte de 30 % en ligne (montant saisi par Laura) et le reste sur place, ou par carte cadeau.
   * acompte : montant en euros à régler en ligne si la cliente paie le reste sur place.
   * lien : la prestation n'est pas réservable en ligne et renvoie vers cette section.
   * note : texte affiché à la place de la liste quand une catégorie n'a pas encore de prestations.
   * noteLien : lien facultatif affiché après cette note, { texte, href }.
   * noteAvant : true met la note en avant (encadré doré, lien en bouton).
   * lieu : adresse de la catégorie, voir « lieux » plus haut.
   * lieuTexte : texte affiché à la place de « À <ville> » sur les cartes, ex. « À Mérignac ou à Bruges ».
   * id : ancre de la catégorie sur la page Prestations. mention : précision affichée sous sa description.
   */
  prestations: [
    {
      id: "maquillage",
      categorie: "Maquillage",
      lieu: "merignac",
      description: "Une prestation personnalisée selon vos envies, votre style et l'occasion : événement, soirée, cérémonie, séance photo ou autre projet. Pour toutes les carnations, des peaux claires aux peaux noires.",
      items: [
        { nom: "Maquillage jour", duree: 45, prix: "55 €" },
        { nom: "Maquillage soir", duree: 60, prix: "70 €" },
        { nom: "Maquillage sophistiqué", duree: 90, prix: "85 €" },
        { nom: "Maquillage invitée", duree: 60, prix: "75 €" },
        { nom: "Maquillage shooting photo", duree: 90, prix: "95 €" },
        {
          nom: "Maquillage cosplay", duree: 90, prix: "95 €",
          description: "Pour une convention, un shooting ou une soirée costumée : un maquillage pensé pour votre personnage, votre perruque et votre costume."
        },
        { nom: "Maquillage mariée + essai", duree: 90, prix: "200 € ou 480 €", lien: "mariage.html" }
      ]
    },
    {
      id: "cours-ateliers",
      page: "cours-maquillage-merignac.html",
      categorie: "Cours & ateliers",
      lieu: "merignac",
      description: "Apprenez à révéler votre beauté, simplement.",
      items: [
        {
          nom: "Cours d'auto-maquillage, formule 1", duree: 90, prix: "85 €", acompte: 25.5,
          description: "Apprenez les gestes adaptés à votre visage pour reproduire facilement votre maquillage au quotidien."
        },
        {
          nom: "Cours d'auto-maquillage, formule 2", duree: 150, prix: "105 €", acompte: 31.5,
          description: "Une formule plus complète pour approfondir votre routine, découvrir de nouvelles techniques et pratiquer à votre rythme."
        },
        {
          nom: "Atelier maquillage EVJF", duree: 120, prix: "45 € par personne", lien: "atelier-maquillage-evjf-bordeaux.html",
          description: "Pour un enterrement de vie de jeune fille, chez vous ou dans votre location autour de Bordeaux : de 4 à 8 participantes, la future mariée offerte dès 6. Chacune apprend à se maquiller et repart prête pour la soirée."
        }
      ]
    },
    {
      id: "soins",
      page: "soins-visage-merignac.html",
      categorie: "Soins du visage",
      // Rouverts le 18/12/2026 à Bruges (adresse donnée dans le formulaire) ; Mérignac bientôt disponible, le temps de l'équiper.
      // Quand Mérignac sera prêt : supprimez la ligne « mention » et mettez lieu: "" (adresse alors précisée à la confirmation),
      // adaptez le haut et l'accès de soins-visage-merignac.html, puis lancez node _outils/generer-html.js.
      lieu: "bruges",
      lieuTexte: "À Mérignac ou à Bruges",
      description: "Des soins personnalisés pour une peau sublimée, inspirés de la nature et du calme des pays du Nord.",
      mention: "À Mérignac, bientôt disponible : en attendant, je vous reçois à Bruges.",
      items: [
        {
          nom: "Soin du visage personnalisé", duree: 60, prix: "65 €",
          description: "Une pause au calme, comme une promenade dans une forêt du Nord. Après un temps d'échange et d'observation, je compose un soin sur mesure pour votre peau : douceur, confort et un vrai moment de détente."
        },
        {
          nom: "Rituel repulpant", duree: 75, prix: "85 €",
          description: "Un voyage sensoriel en cinq temps, comme une veillée au coin du feu après une journée dans la neige : un nettoyage de peau avec gommage, une séance de lunettes de massage des yeux, puis le massage repulpant du visage, lent et enveloppant. Pendant la pose du masque, une réflexologie crânienne prolonge la détente. Pour finir, un sérum et une crème adaptés à votre peau, pour une peau confortable et un teint éclatant."
        },
        {
          nom: "Rituel revitalisant", duree: 90, prix: "90 €",
          description: "Un rituel en trois temps, de la forêt aux lumières du Nord : un nettoyage de peau en profondeur, une séance de madérothérapie du visage, un massage aux outils en bois qui détend les traits, puis une séance de luminothérapie aux douces couleurs d'aurore boréale. Pour une peau nette, un teint lumineux et un vrai moment de détente. Contre-indications à la luminothérapie : grossesse, épilepsie, traitement photosensibilisant (certains antibiotiques, isotrétinoïne…), cancer en cours et maladies de peau sensibles à la lumière."
        }
      ]
    },
    {
      id: "plasma-froid",
      page: "plasma-froid.html",
      categorie: "Plasma froid",
      lieu: "bruges",
      description: "Des séances par zone, après un diagnostic personnalisé.",
      mention: "Contre-indications : grossesse, allaitement, troubles mentaux en stade aigu, cancers. Une évaluation personnalisée est faite avant chaque séance.",
      items: [
        { nom: "Plasma froid : Visage entier", duree: 60, prix: "200 €" },
        { nom: "Plasma froid : Contour des yeux", duree: 60, prix: "400 €" },
        { nom: "Plasma froid : Front", duree: 30, prix: "100 €" },
        { nom: "Plasma froid : Oreilles", duree: 45, prix: "120 €" },
        { nom: "Plasma froid : Pavillon de l'oreille", duree: 30, prix: "90 €" },
        { nom: "Plasma froid : Pattes-d'oie", duree: 60, prix: "200 €" },
        { nom: "Plasma froid : Sillon", duree: 30, prix: "100 €" },
        { nom: "Plasma froid : Nez", duree: 30, prix: "110 €" },
        { nom: "Plasma froid : Lèvres", duree: 45, prix: "90 €" },
        { nom: "Plasma froid : Contour de la bouche", duree: 45, prix: "120 €" },
        { nom: "Plasma froid : Cou", duree: 30, prix: "100 €" },
        { nom: "Plasma froid : Décolleté", duree: 30, prix: "120 €" },
        { nom: "Plasma froid : Bosse de bison", duree: 30, prix: "150 €" },
        { nom: "Plasma froid : Aisselles", duree: 30, prix: "100 €" },
        { nom: "Plasma froid : Mains", duree: 30, prix: "120 €" },
        { nom: "Plasma froid : Cheveux", duree: 30, prix: "120 €" },
        { nom: "Plasma froid : Bras", duree: 30, prix: "300 €" },
        { nom: "Plasma froid : Taches brunes", duree: 30, prix: "50 €" },
        { nom: "Plasma froid : Excroissances", duree: 30, prix: "20 €" },
        { nom: "Plasma froid : Culotte de cheval", duree: 30, prix: "300 €" },
        { nom: "Plasma froid : Cuisses intérieur", duree: 30, prix: "300 €" },
        { nom: "Plasma froid : Cuisses extérieur", duree: 30, prix: "300 €" },
        { nom: "Plasma froid : Cuisses avant ou arrière", duree: 30, prix: "200 €" },
        { nom: "Plasma froid : Dos", duree: 30, prix: "300 €" },
        { nom: "Plasma froid : Fesses", duree: 30, prix: "300 €" },
        { nom: "Plasma froid : Genoux", duree: 30, prix: "100 €" },
        { nom: "Plasma froid : Acné", duree: 30, prix: "50 €" },
        { nom: "Plasma froid : Acné dos", duree: 20, prix: "de 50 € à 300 €" },
        { nom: "Plasma froid : Vergetures", duree: 30, prix: "de 50 € à 150 €" },
        { nom: "Plasma froid : Cicatrices", duree: 30, prix: "Sur devis" },
        { nom: "Plasma froid : Amincissement ventre", duree: 75, prix: "de 300 € à 400 €" },
        { nom: "Plasma froid : Coudes", duree: 30, prix: "100 €" }
      ]
    },
    {
      id: "ongles",
      page: "ongles-semi-permanent-merignac.html",
      categorie: "Ongles",
      lieu: "merignac",
      description: "Des mains soignées, jusqu'au bout des ongles.",
      // Ouvert le 23/12/2026 (fin de la recherche de modèles à 10 €). « ouvert: false » cacherait de nouveau la carte.
      items: [
        { nom: "Mains : manucure + vernis classique", duree: 40, prix: "35 €" },
        { nom: "Mains : vernis semi-permanent", duree: 45, prix: "45 €" },
        { nom: "Mains : dépose semi-permanent + manucure", duree: 45, prix: "30 €", sansSupplement: true },
        { nom: "Mains : dépose + repose semi-permanent", duree: 75, prix: "50 €" },
        // Gainage : pas proposé à l'ouverture (choix de Laura, 15/12/2026). Pour le proposer, enlever les // des deux lignes.
        // { nom: "Mains : gainage gel sur ongle naturel", duree: 90, prix: "60 €" },
        // { nom: "Mains : remplissage gainage", duree: 90, prix: "55 €" },
        { nom: "Mains : dépose gel + manucure", duree: 60, prix: "40 €", sansSupplement: true },
        { nom: "Pieds : beauté des pieds + vernis classique", duree: 30, prix: "30 €" },
        { nom: "Pieds : vernis semi-permanent", duree: 45, prix: "40 €" },
        { nom: "Pieds : dépose + repose semi-permanent", duree: 75, prix: "45 €" },
        { nom: "Pieds : dépose + beauté des pieds", duree: 45, prix: "30 €", sansSupplement: true }
      ],
      // Suppléments à cocher dans le formulaire ; leur durée s'ajoute pour trouver un créneau assez long.
      // parOngle : durée par ongle, multipliée par le nombre d'ongles choisi (le prestige est estimé à 15 min par ongle).
      // description : ce qui est possible, affiché sous le nom sur la carte (Laura ne peint pas à main levée).
      supplements: [
        { nom: "French classique", duree: 15, prix: "+10 €" },
        { nom: "Babyboomer", duree: 20, prix: "+15 €", description: "Dégradé du rose au blanc" },
        { nom: "Effet chrome", duree: 10, prix: "+10 €", description: "Reflet miroir or, argent, rose, nacré ou bronze" },
        { nom: "Cat eye", duree: 15, prix: "+10 €", description: "Reflet magnétique qui bouge avec la lumière" },
        { nom: "Nail art simple", duree: 5, parOngle: true, prix: "+3 € par ongle", description: "Paillettes, points, strass ou petit sticker" },
        { nom: "Nail art élaboré", duree: 15, parOngle: true, prix: "+5 € par ongle", description: "Stamping, décalcomanie, dentelle ou dégradé pailleté" },
        { nom: "Nail art prestige", duree: 15, parOngle: true, prix: "dès 8 € par ongle", description: "Relief en gel 3D, perles, breloques, création sur mesure" }
      ]
    },
    {
      id: "press-on",
      categorie: "Press-on",
      description: "Des press-on faits main et sur mesure, à poser vous-même.",
      items: [],
      page: "press-on.html",
      note: "Sur mesure, de 45 € à 95 €, kit de pose inclus.",
      noteLien: { texte: "Décrire mon projet", href: "contact.html?objet=presson" }
    }
  ],

  // Portfolio : fichiers dans assets/portfolio (nom.jpg et nom-mini.jpg).
  // domaine : « Maquillage » si absent ; sinon par exemple « Ongles », « Press-on » ou « Soins ».
  // categorie : le style à l'intérieur du domaine (Mariée, Soirée, Avant / Après…).
  realisations: [
    { nom: "mariee-1", categorie: "Mariée", alt: "Maquillage de mariée lumineux avec trait d'eye-liner, diadème et collier en cristal" },
    { nom: "soiree-1", categorie: "Soirée", alt: "Smoky eyes marron et lèvres nude, de trois quarts" },
    { nom: "naturel-1", categorie: "Naturel", alt: "Maquillage cuivré aux lèvres terracotta, de trois quarts" },
    { nom: "cosplay-elfes-1", categorie: "Cosplay", alt: "Cosplay de deux elfes en robes de tulle rose, couronnes de fleurs et oreilles pointues, devant un décor de jardin" },
    { nom: "avant-apres-1", categorie: "Avant / Après", largeur: 900, alt: "Avant et après : visage sans maquillage, puis maquillage de mariée doré sous plusieurs angles" },
    { nom: "ongles-rouge-1", domaine: "Ongles", categorie: "Semi-permanent", alt: "Vernis semi-permanent rouge vif sur ongles courts, mains ornées de bagues" },
    { nom: "artistique-1", categorie: "Cosplay", alt: "Cosplay de fée : maquillage rose et blanc, oreilles d'elfe et couronne de fleurs" },
    { nom: "presson-noel-fetes-1", domaine: "Press-on", categorie: "Fêtes", alt: "Press-on bordeaux faits main sur leur carte, avec paillettes dorées, flocon blanc et sapins dorés, à côté de la carte FreyAge et de boules de Noël, décor de sapin" },
    { nom: "soiree-4", categorie: "Soirée", alt: "Regard doré, trait d'eye-liner et teint sculpté, de profil" },
    { nom: "ongles-vert-1", domaine: "Ongles", categorie: "Semi-permanent", alt: "Vernis semi-permanent vert kaki très brillant sur ongles courts arrondis" },
    { nom: "cosplay-3", categorie: "Cosplay", alt: "Cosplay de Violet Evergarden souriante, un chat noir dans les bras" },
    { nom: "ongles-bleu-1", domaine: "Ongles", categorie: "Semi-permanent", alt: "Vernis semi-permanent bleu nacré sur ongles courts arrondis" },
    { nom: "ongles-noir-1", domaine: "Ongles", categorie: "Semi-permanent", largeur: 1200, alt: "Vernis semi-permanent noir brillant sur les deux mains, posées sur la lampe" },
    { nom: "mariee-3", categorie: "Mariée", alt: "Maquillage bohème aux tons cuivrés avec couronne de fleurs séchées" },
    { nom: "naturel-3", categorie: "Naturel", alt: "Maquillage doux aux tons dorés et lèvres rosées, de face" },
    { nom: "soiree-5", categorie: "Soirée", alt: "Eye-liner graphique, fard orangé et lèvres rouges, de face" },
    { nom: "cosplay-elfes-2", categorie: "Cosplay", alt: "Essai de maquillage d'elfe : paupières roses et vert tendre, demi-perles dorées au coin de l'œil" },
    { nom: "presson-or-fetes-1", domaine: "Press-on", categorie: "Fêtes", alt: "Press-on nude et or en amande faits main sur leur carte, avec french et ongles pailletés dorés, étoiles dorées et perle, à côté de la carte FreyAge et d'une boule de Noël bleu nuit, décor de sapin" },
    { nom: "avant-apres-3", categorie: "Avant / Après", largeur: 1200, alt: "Avant et après : visage sans maquillage, puis maquillage cuivré aux lèvres terracotta" },
    { nom: "cosplay-1", categorie: "Cosplay", alt: "Cosplay de Violet Evergarden assise dans l'herbe, devant sa machine à écrire orange" },
    { nom: "presson-cosy-fetes-1", domaine: "Press-on", categorie: "Fêtes", alt: "Press-on Noël cosy faits main sur leur carte, nude rosé et vert sapin, avec sapin doré, guirlande, tricot en relief et houx, à côté de la carte FreyAge, décor de sapin" },
    { nom: "mariee-2", categorie: "Mariée", alt: "Maquillage de mariée au teint lumineux et lèvres nude, avec diadème" },
    { nom: "soiree-3", categorie: "Soirée", alt: "Paupières dorées et trait d'eye-liner, yeux fermés" },
    { nom: "naturel-5", categorie: "Naturel", alt: "Paupières dorées et vertes, longs cils et lèvres nude, yeux fermés" },
    { nom: "artistique-2", categorie: "Cosplay", alt: "Cosplay de fée : paupières roses et blanches irisées, yeux fermés" },
    { nom: "presson-givre-hiver-1", domaine: "Press-on", categorie: "Fêtes", alt: "Press-on Forêt givrée en amande faits main sur leur carte, bleu nuit, argent et blanc laiteux, avec étoiles en strass, lune dorée, flocons et perles, à côté de la carte FreyAge et de cristaux bleus, décor de branches givrées" },
    { nom: "cosplay-5", categorie: "Cosplay", alt: "Cosplay de Violet Evergarden, main gantée dans les cheveux, sur un chemin en forêt" },
    { nom: "soiree-2", categorie: "Soirée", alt: "Smoky eyes intense et lèvres pêche, de trois quarts" },
    { nom: "avant-apres-2", categorie: "Avant / Après", largeur: 900, alt: "Avant et après : visage sans maquillage, puis maquillage doré aux lèvres nude" },
    { nom: "naturel-2", categorie: "Naturel", alt: "Maquillage cuivré aux lèvres terracotta, de face" },
    { nom: "cosplay-2", categorie: "Cosplay", alt: "Cosplay de Violet Evergarden de profil, main gantée près du visage, devant des rochers" },
    { nom: "cosplay-elfes-3", categorie: "Cosplay", alt: "Essai de maquillage d'elfe : paupières vert mousse et dorées, blush rose, yeux fermés" },
    { nom: "mariee-4", categorie: "Mariée", alt: "Maquillage bohème aux tons cuivrés, couronne de fleurs et main près du visage" },
    { nom: "soiree-6", categorie: "Soirée", alt: "Eye-liner graphique et lèvres rouges, de trois quarts" },
    { nom: "cosplay-4", categorie: "Cosplay", alt: "Cosplay de Violet Evergarden assise dans l'herbe fleurie, à côté de sa machine à écrire" },
    { nom: "naturel-4", categorie: "Naturel", alt: "Regard doré souligné de longs cils et lèvres nude, de face" },
    { nom: "presson-noel-fetes-2", domaine: "Press-on", categorie: "Fêtes", alt: "Gros plan sur des press-on bordeaux : dégradé de paillettes dorées, flocon blanc en relief et sapins dorés, décor de sapin" },
    { nom: "presson-or-fetes-2", domaine: "Press-on", categorie: "Fêtes", alt: "Gros plan sur des press-on nude et or en amande : french pailletée dorée, étoile en métal doré, perle, étoiles et flocon dorés, décor de sapin" },
    { nom: "presson-cosy-fetes-2", domaine: "Press-on", categorie: "Fêtes", alt: "Gros plan sur des press-on nude rosé et vert sapin : sapin doré, guirlande aux petites boules rouges, tricot en relief entre deux filets dorés et houx aux baies dorées, décor de sapin" },
    { nom: "presson-givre-hiver-2", domaine: "Press-on", categorie: "Fêtes", alt: "Gros plan sur des press-on Forêt givrée : chrome argent à gouttes de gel, paysage de neige et flocons sur bleu nuit, lune et étoiles dorées, strass et perles, décor de branches givrées" },
    { nom: "presson-set-signature-1", domaine: "Press-on", categorie: "Prêts à porter", alt: "Press-on Nude signature faits main sur leur carte, ballerine de longueur moyenne, deux taupes avec french fine blanche, filet doré et bille dorée" },
    { nom: "presson-set-nude-or-1", domaine: "Press-on", categorie: "Prêts à porter", alt: "Press-on Nude et or faits main sur leur carte, amande de longueur moyenne, nude nacré, french pailletée dorée, médaillon en œil-de-chat cuivré cerclé d'or, papillon doré, ongle tout pailleté et points dorés" },
    { nom: "presson-set-nuit-1", domaine: "Press-on", categorie: "Prêts à porter", alt: "Press-on Nuit étoilée faits main sur leur carte, ballerine longue, bleu roi, lune et étoiles dorées, ciel étoilé en relief, ongle champagne scintillant à perle, constellation et étoile filante dorées" }
  ]
};

// Catégories pas encore ouvertes (ouvert: false) : carte prête mais cachée, sauf en aperçu (ex. ?apercu=ongles).
// Leurs photos du portfolio (domaine = nom de la catégorie, ex. « Ongles ») restent cachées aussi.
(function (C) {
  var q = typeof location !== "undefined" ? /[?&]apercu=([\w-]+)/.exec(location.search) : null;
  C.prestations.forEach(function (cat) {
    if (cat.ouvert !== false) return;
    if (q && q[1] === cat.id) { cat.apercu = true; return; }
    cat.items = []; cat.supplements = []; cat.mention = "";
    if (C.realisations) C.realisations = C.realisations.filter(function (r) { return r.domaine !== cat.categorie; });
  });
})(window.FREYAGE);

// Maintenance (réglage en haut du fichier) : envoie les visiteurs sur maintenance.html,
// et ramène sur l'accueil celles et ceux qui y restent une fois la maintenance finie.
(function (M) {
  if (!M || typeof location === "undefined") return;
  var page = location.pathname.split("/").pop();
  var apercu = (/[?&]apercu=([\w-]+)/.exec(location.search) || [])[1];
  var passe = apercu === "site";
  try {
    if (passe) sessionStorage.setItem("freyage-maintenance", "passe");
    else passe = sessionStorage.getItem("freyage-maintenance") === "passe";
  } catch (e) { /* stockage indisponible : l'aperçu vaut pour cette page seulement */ }
  if (/^maintenance(\.html)?$/.test(page)) {
    if (!M.actif && apercu !== "maintenance") { location.replace("./"); return; }
    var el = document.getElementById("maintenance-retour");
    if (el && M.retour) { el.textContent = "Retour prévu : " + M.retour.replace(/\.$/, "") + "."; el.hidden = false; }
  } else if (M.actif && !passe && !/^(mentions-legales|cgv)(\.html)?$/.test(page)) {
    document.documentElement.style.visibility = "hidden";
    location.replace("maintenance.html");
  }
})(window.FREYAGE.maintenance);
