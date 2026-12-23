// Rubrique Conseils : écrit conseils.html et une page par article, dans le style des pages du site.
// Les articles sont la source de vérité ici : modifier ou ajouter un article dans ARTICLES (le plus récent en premier),
// puis lancer : node _outils/creer-conseils.js — et ajouter toute nouvelle page à sitemap.xml.
// Le dossier _outils n est pas publié sur le site.
"use strict";
const fs = require("fs"), path = require("path");
const R = path.join(__dirname, "..");
const SITE = "https://freyage.fr/";
const DATE = "2026-11-19";
const dateFr = d => new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const texte = html => html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const ul = items => "<ul>\n" + items.map(i => "          <li>" + i + "</li>").join("\n") + "\n        </ul>";

// Photo dans un article : dans une section, ou en tête avec « image » (elle sert aussi d'aperçu au partage).
const fig = (i, premiere) => `<figure class="article-photo${i.portrait ? " portrait" : ""}"><img src="${i.src}" width="${i.w}" height="${i.h}" alt="${esc(i.alt)}"${premiere ? "" : ' loading="lazy"'}>${i.legende ? `<figcaption>${i.legende}</figcaption>` : ""}</figure>`;

const ARTICLES = [
  {
    // Calendrier éditorial : prévu le 16/02/2027, écrit le 23/12/2026. Illustration dessinée (pas de photo de pose de mariée pour l'instant).
    slug: "conseils-ongles-mariee",
    date: "2026-12-23",
    titre: "Ongles de mariée : couleur, forme et bon moment pour la pose",
    title: "Ongles de mariée : french, babyboomer ou press-on ? | FreyAge",
    description: "French ou babyboomer, forme, longueur, date de la pose, press-on : mes conseils pour des ongles de mariée impeccables le jour J et jusqu'au voyage de noces.",
    resume: "French ou babyboomer, forme, longueur et bon moment pour la pose : des ongles impeccables le jour J et pendant le voyage de noces.",
    image: { src: "assets/conseils/ongles-mariee.jpg", w: 1200, h: 800, alt: "Illustration de deux manucures de mariée sur ongles courts : à gauche une french au bout blanc net, à droite un babyboomer en dégradé du rose au blanc", legende: "French ou babyboomer&nbsp;: les deux finitions de l'option Ongles de la mariée." },
    intro: "Le jour du mariage, vos mains sont partout sur les photos&nbsp;: l'échange des alliances, le bouquet, la bague en gros plan. Pas besoin d'en faire trop&nbsp;: des ongles nets, dans une teinte qui va avec votre robe, et c'est parfait. Voici comment je conseille les futures mariées pour choisir la finition, la forme et le bon moment pour la pose.",
    sections: [
      ["French ou babyboomer : les deux classiques", `<p>Ce sont les deux finitions que je propose avec l'option Ongles de la mariée.</p>
        ${ul([
          "<strong>La french</strong>&nbsp;: une base rosée, naturelle, et un bout blanc bien net. Elle est intemporelle, et elle ressort très bien sur les photos.",
          "<strong>Le babyboomer</strong>&nbsp;: un dégradé tout doux du rose au blanc, sans ligne marquée. Plus moderne, il va très bien aux ongles courts."
        ])}
        <p>Vous hésitez&nbsp;? La french pour un style classique et soigné, le babyboomer pour un effet plus naturel et plus doux.</p>`],
      ["Accorder ses ongles à sa robe", `${ul([
          "<strong>Une robe blanc pur</strong>&nbsp;: un blanc franc, pour le bout de la french ou le haut du dégradé.",
          "<strong>Une robe ivoire ou champagne</strong>&nbsp;: un blanc plus doux, légèrement crème. À côté d'un blanc trop vif, l'ivoire peut paraître jauni.",
          "<strong>Des détails dorés ou des perles</strong> sur la robe ou dans les cheveux&nbsp;: une touche d'or ou de nacre sur l'annulaire fait le lien. C'est du <a href=\"ongles-semi-permanent-merignac.html\">nail art</a>, en supplément."
        ])}
        <p>Apportez une photo de votre robe, ou un petit morceau de tissu si vous en avez un&nbsp;: on choisit la teinte ensemble.</p>`],
      ["Quelle forme et quelle longueur&nbsp;?", `<p>Le semi-permanent se pose sur vos ongles naturels&nbsp;: la longueur, c'est la vôtre. Et c'est très bien comme ça. Des ongles courts ou moyens, bien limés, font des mains soignées, et vous restez à l'aise toute la journée pour enfiler l'alliance, tenir le bouquet ou fermer les boutons de la robe.</p>
        ${ul([
          "<strong>Arrondie</strong>&nbsp;: la plus naturelle, idéale sur ongles courts.",
          "<strong>Amande</strong>&nbsp;: elle allonge les doigts, si vos ongles ont un peu de longueur.",
          "<strong>Carrée aux coins arrondis</strong>&nbsp;: nette et graphique, très jolie avec une french."
        ])}
        <p>Laissez pousser vos ongles quelques semaines avant&nbsp;: je leur donne leur forme le jour de la pose.</p>`],
      ["Quand faire la pose&nbsp;?", `<p>Le semi-permanent se pose quelques jours avant le mariage, à Mérignac. Pas trop tôt, parce que l'ongle pousse et laisse un espace à la base. Pas la veille non plus&nbsp;: vous aurez mille choses à faire, et il vaut mieux garder une marge.</p>
        <p>Il tient en général 2 à 3&nbsp;semaines&nbsp;: vos ongles sont impeccables le jour&nbsp;J, et encore pendant le voyage de noces.</p>
        ${ul([
          "Réservez la pose en même temps que votre essai maquillage, pour avoir le créneau qui vous arrange.",
          "Vous avez du gel ou du semi-permanent posé ailleurs&nbsp;? Dites-le-moi en réservant, pour que je prévoie le temps de la dépose."
        ])}`],
      ["Préparer ses mains", ul([
        "Dans les semaines qui précèdent, une crème pour les mains chaque soir, et un peu d'huile sur les cuticules.",
        "Ne coupez pas vos cuticules vous-même&nbsp;: je les repousse en douceur pendant la pose.",
        "Mettez des gants pour le ménage et la vaisselle.",
        "Le matin du mariage, un peu de crème pour les mains, bien essuyée sur les ongles&nbsp;: vos mains sont prêtes pour la photo de la bague."
      ])],
      ["Envie d'ongles longs ou très décorés : les press-on", `<p>Vous rêvez d'ongles longs, de perles ou de dentelle pour un seul jour&nbsp;? Les press-on sont faits pour ça. Je les crée à la main, à vos mesures et assortis à votre robe, et vous les posez vous-même le matin du mariage. Après la fête, ils s'enlèvent en douceur, et se reposent pour une autre occasion.</p>
        ${fig({ src: "assets/portfolio/presson-set-signature-1.jpg", w: 900, h: 1200, alt: "Press-on Nude signature faits main sur leur carte, ballerine de longueur moyenne, deux taupes avec french fine blanche, filet doré et bille dorée", legende: "Nude signature&nbsp;: une french fine et un filet doré.", portrait: true })}
        ${ul([
          "Commandez-les au moins 3&nbsp;semaines avant le mariage&nbsp;: le temps de recevoir le kit de mesure, puis 5 à 10&nbsp;jours de fabrication.",
          "Dès que vous les recevez, posez-les à blanc, sans adhésif, pour vérifier la taille de chaque ongle.",
          "Le matin du mariage, posez-les une fois douchée, et évitez l'eau chaude pendant l'heure qui suit."
        ])}
        <p>Tout le pas à pas est dans mon article <a href="conseils-poser-press-on.html">Press-on&nbsp;: comment les poser, les faire tenir et les retirer</a>. Et si le temps manque pour le sur-mesure, le set <a href="press-on.html#sets-prets">Nude signature</a>, prêt à porter, part sous 3&nbsp;jours ouvrés.</p>`],
      ["Et les pieds&nbsp;?", `<p>Sandales ouvertes, ou pieds nus sur la plage du voyage de noces&nbsp;? Pensez aussi à vos pieds. Le <a href="ongles-semi-permanent-merignac.html">semi-permanent des pieds</a> peut se poser le même jour que les mains, dans la même teinte, ou dans un rose ou un rouge plus franc.</p>`],
      ["Vos questions", `<h3>Combien coûtent les ongles de la mariée&nbsp;?</h3>
        <p>Avec une <a href="mariage.html">formule maquillage mariée</a>, l'option Ongles de la mariée coûte 50&nbsp;€&nbsp;: le semi-permanent des mains, french ou babyboomer au choix.</p>
        <h3>Puis-je réserver seulement les ongles&nbsp;?</h3>
        <p>Oui&nbsp;: une pose de semi-permanent des mains à 45&nbsp;€, avec une french (+10&nbsp;€) ou un babyboomer (+15&nbsp;€).</p>
        <h3>Une french sur des ongles courts, c'est joli&nbsp;?</h3>
        <p>Oui. Sur ongles courts, je fais une french fine. Le babyboomer est encore plus doux, et il ne marque pas la longueur.</p>
        <h3>Et pour ma mère ou mes témoins&nbsp;?</h3>
        <p>Elles peuvent réserver leur pose de semi-permanent à Mérignac, ou choisir des press-on. Vous pouvez aussi leur offrir une <a href="carte-cadeau.html">carte cadeau</a>.</p>
        <h3>Comment l'enlever après le voyage de noces&nbsp;?</h3>
        <p>Surtout, ne l'arrachez pas&nbsp;: vous abîmeriez vos ongles. Je le retire en douceur, avec une dépose suivie d'une manucure ou d'une nouvelle pose.</p>`]
    ],
    cta: ["Des ongles assortis à votre robe&nbsp;?", "Ajoutez l'option Ongles de la mariée à votre formule maquillage&nbsp;: le semi-permanent des mains, french ou babyboomer, posé à Mérignac quelques jours avant le mariage, pour 50&nbsp;€.",
      [["mariage.html", "Voir les formules mariée"], ["ongles-semi-permanent-merignac.html", "Les ongles à Mérignac"], ["press-on.html", "Les press-on sur mesure"]]]
  },
  {
    // Photos de Laura et de sa sœur, avec son accord (23/12/2026). On ne cite pas le lien de parenté dans le texte.
    slug: "conseils-maquillage-elfe-fee",
    date: "2026-12-23",
    titre: "Maquillage d'elfe ou de fée : du croquis au jour J",
    title: "Maquillage d'elfe ou de fée : idées et conseils | FreyAge",
    description: "Couleurs, croquis, essais, oreilles pointues et perles dorées : comment préparer un maquillage d'elfe ou de fée pour un cosplay, un carnaval ou une soirée.",
    resume: "Couleurs, croquis, essais, oreilles pointues et perles dorées : préparer son maquillage d'elfe ou de fée, étape par étape.",
    image: { src: "assets/conseils/elfes-duo.jpg", w: 1200, h: 800, alt: "Deux elfes en robes de tulle rose, couronnes de fleurs et oreilles pointues, devant un décor de jardin", legende: "Le jour J : deux elfes en rose et vert, assorties à leurs robes." },
    intro: "Une elfe ou une fée, c'est le cosplay idéal pour oser la couleur&nbsp;: pas besoin de copier un personnage, on invente le sien. Pour ce duo d'elfes, je suis partie d'un croquis, j'ai fait plusieurs essais, puis j'ai gardé ce qui marchait le mieux pour le jour J. Voici comment je m'y prends, pour un cosplay, un carnaval ou une soirée costumée.",
    sections: [
      ["Elfe ou fée : choisir son ambiance", `${ul([
          "<strong>Une elfe des bois</strong>&nbsp;: des verts mousse, des dorés et des bruns doux, un teint lumineux, et de fins motifs dorés sur le front ou les pommettes.",
          "<strong>Une fée des fleurs</strong>&nbsp;: des roses poudrés, du pêche et du blanc irisé, des joues bien roses et quelques petites perles.",
          "<strong>Une elfe d'hiver</strong>&nbsp;: de l'argent, du lilas et du bleu glacé, avec beaucoup de lumière."
        ])}
        <p>Le plus simple, c'est de partir de la tenue&nbsp;: reprenez une ou deux couleurs de la robe ou des fleurs, et le visage s'accorde tout de suite au costume. Ici, les robes étaient roses, brodées de fleurs vertes&nbsp;: le maquillage est rose et vert.</p>`],
      ["Commencer sur papier", `<p>Sur une planche visage, qu'on appelle aussi «&nbsp;face chart&nbsp;», on essaie les couleurs et les motifs sans se démaquiller dix fois. Sur celle-ci&nbsp;: un fard vert mousse étiré en pointe, un trait d'eye-liner, des motifs dorés sur le front, le nez et les joues, et une bouche corail.</p>
        ${fig({ src: "assets/conseils/elfes-croquis.jpg", w: 660, h: 880, alt: "Croquis de maquillage d'elfe sur une planche visage : fard vert mousse étiré, motifs dorés sur le front et les joues, lèvres corail", legende: "Le croquis : il donne une direction, pas une règle.", portrait: true })}
        <p>Le croquis n'a pas besoin d'être suivi à la lettre. Il sert à choisir l'ambiance, puis on adapte au vrai visage.</p>`],
      ["Faire un essai, puis un autre", `<p>Un fard qui est joli sur papier peut changer complètement sur la peau. Alors j'essaie, je prends des photos, et je recommence.</p>
        ${fig({ src: "assets/conseils/elfes-essais.jpg", w: 1200, h: 800, alt: "Deux essais de maquillage d'elfe : paupières vert mousse et dorées, yeux fermés, puis paupières roses et vert tendre avec des demi-perles dorées", legende: "Deux essais : vert mousse et doré, puis rose et vert tendre avec des demi-perles." })}
        ${ul([
          "Faites l'essai avec la tenue, ou au moins sa couleur près du visage.",
          "Prenez-vous en photo à la lumière du jour, puis au flash&nbsp;: c'est là qu'on voit si les couleurs ressortent.",
          "Gardez les photos de vos essais. Le jour J, elles vous servent de modèle."
        ])}`],
      ["Les oreilles pointues", `<p>Choisissez-les le plus proches possible de votre carnation. Une touche du même blush que vos joues sur la pointe, et elles ont l'air de faire partie de vous. Placez les cheveux, la perruque ou la couronne de fleurs par-dessus la jonction&nbsp;: on ne voit plus où elles commencent.</p>`],
      ["Perles, strass et motifs dorés", `<p>Quelques demi-perles ou strass au coin de l'œil ou sur les tempes, et l'effet féerique est là. Pour les motifs, un eye-liner doré ou un fard doré humidifié, posé au pinceau fin.</p>
        <p>Collez les perles avec une colle faite pour la peau, comme une colle à faux cils, jamais avec une colle de loisirs créatifs. Si c'est la première fois, essayez-la d'abord sur une toute petite zone. Et si ça pique ou si ça chauffe, on enlève.</p>`],
      ["Le teint et les lèvres : tout en lumière", ul([
        "Un teint léger et lumineux, à votre teinte.",
        "De l'enlumineur en haut des pommettes et sur l'arête du nez.",
        "Un blush rose posé haut sur les joues, presque jusqu'aux tempes.",
        "Des lèvres rosées ou corail, sans contour marqué."
      ])],
      ["Le jour J", `<ol>
          <li>Tout ce qui passe par la tête, avant le maquillage.</li>
          <li>Le maquillage, en reprenant les photos de votre essai.</li>
          <li>Les perles et les strass, une fois les fards posés.</li>
          <li>Les oreilles, puis la perruque ou la couronne de fleurs.</li>
        </ol>
        <p>Pour que tout reste en place pendant des heures, voici <a href="conseils-maquillage-cosplay-convention.html">comment faire tenir son maquillage toute une journée de convention</a>.</p>`],
      ["Jusqu'au bout des ongles", `<p>Sur les photos, les mains se voient aussi, autour d'un bouquet ou d'une baguette. Je crée des <a href="press-on.html#cosplay">press-on cosplay</a> assortis à votre tenue, à poser vous-même le matin. Commandez-les au moins 3&nbsp;semaines avant.</p>`],
      ["Vos questions", `<h3>Combien de temps faut-il pour un maquillage d'elfe&nbsp;?</h3>
        <p>Comptez environ 1&nbsp;h&nbsp;30 avec les perles et les motifs dorés.</p>
        <h3>Faut-il une perruque&nbsp;?</h3>
        <p>Non. Vos cheveux, une couronne de fleurs et des oreilles pointues suffisent.</p>
        <h3>Je veux un maquillage de fée simple, c'est possible&nbsp;?</h3>
        <p>Oui&nbsp;: un fard rose irisé, un blush rose posé haut et quelques strass au coin de l'œil. C'est déjà très féerique.</p>
        <h3>C'est pour le carnaval, quand réserver&nbsp;?</h3>
        <p>Mardi gras tombe le 9&nbsp;février 2027. Pensez à réserver quelques semaines avant, surtout pour un samedi.</p>`]
    ],
    cta: ["Elfe, fée ou créature des bois&nbsp;?", "Je vous maquille à Mérignac, près de Bordeaux, pour votre cosplay, votre carnaval ou votre soirée costumée&nbsp;: 95&nbsp;€, environ 1&nbsp;h&nbsp;30. Envoyez-moi une photo de votre tenue.",
      [["index.html?prestation=Maquillage%20cosplay#rdv", "Réserver un maquillage cosplay"], ["conseils-maquillage-cosplay-bordeaux.html", "Tous mes conseils de maquillage cosplay"], ["portfolio.html", "Voir mes réalisations"]]]
  },
  {
    slug: "conseils-poser-press-on",
    date: "2026-12-15",
    titre: "Press-on : comment les poser, les faire tenir et les retirer",
    title: "Poser ses press-on : pose, tenue et retrait | FreyAge",
    description: "Préparer l'ongle, trouver la bonne taille, poser, faire tenir et retirer ses press-on sans abîmer ses ongles : mes conseils pas à pas pour des faux ongles impeccables.",
    resume: "Préparer l'ongle, trouver la bonne taille, poser, faire tenir et retirer sans rien abîmer.",
    image: { src: "assets/conseils/press-on-nude-or.jpg", w: 1200, h: 800, alt: "Press-on nude et or en amande faits main sur leur carte : french et ongles pailletés dorés, étoiles dorées et perle", legende: "Mon set nude et or, prêt à être posé." },
    intro: "Les press-on sont des faux ongles prêts à poser, que l'on met soi-même, à la maison, en quelques minutes. Bien posés, ils ont l'air de vrais ongles. Voici comment les préparer, les poser, les faire tenir, puis les retirer en douceur.",
    sections: [
      ["Préparer vos ongles", `<p>C'est l'étape qui fait toute la différence&nbsp;: sur un ongle propre et sec, le press-on tient bien mieux.</p>
        <ol>
          <li>Lavez-vous les mains, puis séchez-les bien.</li>
          <li>Repoussez doucement les cuticules avec le bâtonnet&nbsp;: le press-on se pose sur l'ongle, pas sur la peau.</li>
          <li>Si vos ongles sont longs, raccourcissez-les un peu&nbsp;: le press-on doit les couvrir entièrement.</li>
          <li>Passez la mini lime très légèrement sur la surface, juste pour la rendre mate. Inutile d'appuyer.</li>
          <li>Nettoyez chaque ongle avec la lingette, pour enlever la poussière et le gras.</li>
        </ol>
        <p>Ensuite, plus de crème ni d'huile sur les mains avant la pose&nbsp;: elles empêchent l'adhésif d'accrocher.</p>`],
      ["Trouver la bonne taille pour chaque doigt", `<p>Avant de coller quoi que ce soit, posez chaque press-on sur son ongle, à blanc, pour vérifier.</p>
        ${ul([
          "<strong>Le bon press-on</strong> couvre votre ongle d'un bord à l'autre, sans toucher la peau, et suit sa courbe.",
          "<strong>Trop étroit</strong>, il se soulève sur les côtés et se décolle vite.",
          "<strong>Entre deux tailles</strong>, prenez la plus grande et limez légèrement les côtés."
        ])}
        <p>Avec mes <a href="press-on.html">press-on sur mesure</a>, cette étape est déjà faite&nbsp;: grâce au kit de mesure, chaque ongle a sa taille.</p>`],
      ["Poser vos press-on", `<ol>
          <li>Collez une pastille adhésive sur votre ongle, appuyez, puis retirez le film du dessus.</li>
          <li>Placez le press-on contre la cuticule, légèrement incliné, puis abaissez-le vers le bout du doigt.</li>
          <li>Appuyez fermement 20 à 30&nbsp;secondes, au centre puis sur les côtés.</li>
          <li>Passez au doigt suivant&nbsp;: un ongle à la fois.</li>
        </ol>
        <p>Si le press-on bouge ou sonne creux quand vous tapotez dessus, l'adhésif n'a pas pris partout&nbsp;: retirez-le tout de suite et recommencez avec une nouvelle pastille.</p>
        ${fig({ src: "assets/portfolio/presson-givre-1.jpg", w: 900, h: 1200, alt: "Press-on Forêt givrée faits main sur leur carte, bleu nuit, argent et blanc laiteux, avec étoiles, lune et perles, à côté de la carte FreyAge", legende: "Forêt givrée&nbsp;: dix press-on, un pour chaque doigt.", portrait: true })}`],
      ["Pastilles ou colle : laquelle choisir&nbsp;?", `${ul([
          "<strong>Les pastilles adhésives</strong>, comprises dans le kit de pose, se posent vite et s'enlèvent facilement. Elles tiennent environ une semaine&nbsp;: parfait pour un mariage, une soirée ou des vacances.",
          "<strong>La colle pour faux ongles</strong> peut tenir plus longtemps, souvent jusqu'à deux semaines, mais le retrait demande plus de patience. Elle n'est pas fournie&nbsp;: si vous en utilisez une, prenez une colle faite pour les ongles, jamais une colle de bricolage."
        ])}
        <p>Pour une première fois, commencez par les pastilles&nbsp;: vous vous habituez à vos press-on, et vous les reposez facilement.</p>`],
      ["Les faire tenir plus longtemps", ul([
        "Évitez l'eau chaude, le bain et la vaisselle pendant la première heure.",
        "Mettez des gants pour la vaisselle et le ménage.",
        "Ne vous servez pas de vos ongles comme d'outils&nbsp;: pour ouvrir une canette ou décoller une étiquette, utilisez la pulpe du doigt.",
        "Si un press-on se soulève, ne le laissez pas comme ça&nbsp;: l'eau pourrait passer dessous. Retirez-le, nettoyez l'ongle et reposez-le avec une nouvelle pastille."
      ])],
      ["Les retirer sans abîmer vos ongles", `<p>La règle d'or&nbsp;: on ne tire jamais. Arracher un press-on, c'est le meilleur moyen d'abîmer son ongle.</p>
        <ol>
          <li>Faites tremper vos doigts 5 à 10&nbsp;minutes dans de l'eau tiède savonneuse.</li>
          <li>Glissez doucement le bâtonnet sous le bord du press-on, par le côté, et soulevez petit à petit.</li>
          <li>S'il résiste, retrempez quelques minutes. Une goutte d'huile autour de l'ongle aide l'eau à passer.</li>
          <li>Enlevez les restes d'adhésif, sur votre ongle comme à l'intérieur du press-on.</li>
        </ol>
        <p>Avec de la colle, le trempage sera plus long&nbsp;: prenez votre temps.</p>`],
      ["Les réutiliser et les ranger", `<p>Bien retirés, vos press-on se reposent plusieurs fois.</p>
        ${ul([
          "Nettoyez l'intérieur et laissez-les sécher.",
          "Rangez-les sur leur carte, dans l'ordre de vos doigts, pour retrouver les tailles sans chercher.",
          "Gardez-les dans leur boîte, à l'abri du soleil et de la chaleur."
        ])}`],
      ["Vos questions", `<h3>Les press-on abîment-ils les ongles&nbsp;?</h3>
        <p>Ce qui abîme l'ongle, c'est surtout de les arracher. Retirés en douceur, après un trempage, ils se décollent sans forcer.</p>
        <h3>Combien de temps tiennent-ils&nbsp;?</h3>
        <p>Cela dépend de l'adhésif, de vos ongles et de vos activités. Avec les pastilles, comptez environ une semaine&nbsp;; avec de la colle, souvent jusqu'à deux semaines.</p>
        <h3>Peut-on les poser sur du vernis&nbsp;?</h3>
        <p>Mieux vaut les poser sur l'ongle nu&nbsp;: sur du vernis, l'adhésif accroche moins bien, et le vernis risque de partir avec le press-on.</p>
        <h3>Je n'ai jamais porté de faux ongles, par quoi commencer&nbsp;?</h3>
        <p>Par une longueur courte, de 2 à 4&nbsp;mm, et une forme arrondie ou en amande. On s'y habitue très vite.</p>`]
    ],
    cta: ["Envie de press-on faits pour vos ongles&nbsp;?", "Je les crée à la main, à vos mesures, de 45 à 95&nbsp;€, kit de pose compris. À récupérer à Mérignac, ou envoyés en lettre suivie.",
      [["contact.html?objet=presson", "Décrire mon projet"], ["press-on.html", "Découvrir les press-on sur mesure"], ["portfolio.html", "Voir mes réalisations"]]]
  },
  {
    slug: "conseils-maquillage-cosplay-bordeaux",
    date: "2026-12-11",
    titre: "Maquillage cosplay : réussir son personnage, étape par étape",
    title: "Maquillage cosplay à Bordeaux : conseils de maquilleuse | FreyAge",
    description: "Images de référence, perruque, regard, essai : mes conseils de maquilleuse pour un maquillage cosplay réussi, et comment réserver le vôtre près de Bordeaux.",
    resume: "Regard, sourcils, perruque, essai : les étapes pour que l'on reconnaisse votre personnage au premier coup d'œil.",
    image: { src: "assets/conseils/cosplay-regard.jpg", w: 1200, h: 800, alt: "Cosplay de Violet Evergarden : frange blonde, regard tourné au loin et broche émeraude au col", legende: "Cosplay de Violet Evergarden : un maquillage discret, où tout passe par le regard." },
    intro: "Le costume se voit de loin, mais sur les photos, c'est le visage que l'on regarde. Le maquillage fait le lien entre vous et votre personnage. Voici comment le réussir, que vous le fassiez vous-même ou que vous le confiiez à une maquilleuse.",
    sections: [
      ["Partir du personnage", `<p>Avant de sortir les pinceaux, rassemblez trois ou quatre images de votre personnage&nbsp;: de face, de profil, et celle où on le reconnaît tout de suite. Puis notez les détails qui le rendent unique.</p>
        ${ul([
          "<strong>Le regard</strong>&nbsp;: grand et rond, étiré, fatigué, menaçant&nbsp;?",
          "<strong>Les sourcils</strong>&nbsp;: fins ou épais, droits ou arqués&nbsp;? Ils changent toute l'expression.",
          "<strong>Le signe distinctif</strong>&nbsp;: une cicatrice, un tatouage, un grain de beauté, des joues très roses."
        ])}
        <p>Si ces trois points sont réussis, on reconnaît le personnage, même avec un maquillage très simple.</p>`],
      ["Naturel, animé ou fantastique : trouver le bon style", `${ul([
          "<strong>Naturel</strong>&nbsp;: le personnage a un visage humain, comme dans un film ou une série. On unifie le teint, on redessine les sourcils, et c'est déjà lui.",
          "<strong>Animé</strong>&nbsp;: les yeux prennent toute la place. On agrandit le regard, et on garde le nez et la bouche discrets.",
          "<strong>Fantastique</strong>&nbsp;: elfe, fée ou créature. On ose la couleur, les reflets irisés et les accessoires, comme des oreilles pointues. Tout est expliqué dans <a href=\"conseils-maquillage-elfe-fee.html\">mon article sur le maquillage d'elfe ou de fée</a>."
        ])}
        ${fig({ src: "assets/portfolio/artistique-2.jpg", w: 900, h: 1200, alt: "Maquillage de fée : paupières roses et blanches irisées, lèvres rosées, oreilles d'elfe et couronne de fleurs", legende: "Une fée aux paupières roses et blanches irisées.", portrait: true })}`],
      ["Accorder le maquillage à la perruque", `<p>Une perruque rose, argentée ou très noire change les couleurs de votre visage. Essayez-la avant de choisir vos teintes.</p>
        ${ul([
          "<strong>Les sourcils</strong>&nbsp;: un mascara teinté ou un fard, un ton plus foncé que la perruque.",
          "<strong>Le blush</strong>&nbsp;: pêche avec du blond ou du roux, rose froid avec du noir, du bleu ou de l'argenté.",
          "<strong>Le teint</strong>&nbsp;: gardez votre carnation. Un personnage se reconnaît à ses couleurs, à son regard et à ses accessoires, pas à la teinte de votre peau."
        ])}`],
      ["Agrandir le regard, le secret des personnages d'animé", ul([
        "Un crayon beige dans la muqueuse du bas&nbsp;: l'œil paraît tout de suite plus grand.",
        "Un trait d'eye-liner qui descend légèrement au coin externe, pour un regard rond et doux, ou qui remonte, pour un regard perçant.",
        "Un fard clair et satiné au centre de la paupière, et un brun doux dans le creux.",
        "Des faux cils en petites touffes&nbsp;: les plus longues au milieu pour arrondir l'œil, à l'extérieur pour l'étirer."
      ])],
      ["Changer les traits avec les ombres", `<p>L'ombre et la lumière redessinent un visage, sans rien coller dessus. C'est ce qui permet d'incarner un personnage très différent de soi.</p>
        ${ul([
          "<strong>Pour durcir les traits</strong>&nbsp;: des sourcils plus épais et plus bas, une ombre sous les pommettes et le long de la mâchoire.",
          "<strong>Pour les adoucir</strong>&nbsp;: des sourcils plus fins, un blush posé haut sur les joues, une touche de lumière sur l'arête du nez."
        ])}
        <p>Estompez longtemps&nbsp;: en photo, une ombre mal fondue se voit tout de suite.</p>`],
      ["Faire un essai avant le jour J", `<p>Une semaine avant, maquillez-vous entièrement, avec la perruque. Prenez-vous en photo à la lumière du jour, puis au flash, et gardez le maquillage quelques heures&nbsp;: vous verrez ce qui bouge. Si vous utilisez une colle pour la première fois, essayez-la d'abord sur une toute petite zone de peau.</p>
        <p>Pour que tout reste en place ensuite, voici <a href="conseils-maquillage-cosplay-convention.html">comment faire tenir son maquillage toute une journée de convention</a>.</p>`],
      ["Se faire maquiller près de Bordeaux : comment ça se passe", `<p>Envie de vous laisser faire&nbsp;? Chez FreyAge, un maquillage cosplay dure environ 1&nbsp;h&nbsp;30 et coûte 95&nbsp;€, à Mérignac, tout près de Bordeaux.</p>
        <ol>
          <li>Vous m'envoyez des images de votre personnage, avec une photo du costume et de la perruque.</li>
          <li>On choisit ensemble ce qu'on garde et ce qu'on adapte à votre visage.</li>
          <li>Le jour du rendez-vous, vous venez avec votre perruque et un haut qui ne s'enlève pas par la tête.</li>
          <li>Il ne vous reste plus qu'à enfiler le costume.</li>
        </ol>
        <p>Pour une convention à Bordeaux, comme Animasia ou le Bordeaux Geekfest, pensez à réserver quelques semaines avant.</p>`],
      ["Jusqu'au bout des ongles", `<p>Sur les photos, vos mains se voient aussi&nbsp;: posées sur un sabre, un éventail ou une lettre. Je crée des <a href="press-on.html#cosplay">press-on cosplay</a> aux couleurs de votre personnage, que vous posez vous-même le matin de la convention. Commandez-les au moins 3&nbsp;semaines avant.</p>`],
      ["Vos questions", `<h3>Faut-il déjà avoir le costume&nbsp;?</h3>
        <p>Non. Une photo suffit pour accorder les couleurs.</p>
        <h3>C'est mon premier cosplay, par quel personnage commencer&nbsp;?</h3>
        <p>Choisissez un personnage que vous aimez vraiment, avec un visage humain. On se concentre sur le regard et les sourcils, et l'effet est déjà là.</p>
        <h3>Et si mon personnage ne me ressemble pas du tout&nbsp;?</h3>
        <p>C'est tout le plaisir du cosplay. Avec les ombres, les sourcils et le regard, on va très loin, en respectant votre carnation.</p>`]
    ],
    cta: ["Quel personnage voulez-vous incarner&nbsp;?", "Dites-le-moi, je m'occupe du maquillage.",
      [["index.html?prestation=Maquillage%20cosplay#rdv", "Réserver un maquillage cosplay"], ["conseils-cosplay-violet-evergarden-maquillage.html", "Le maquillage de Violet Evergarden"], ["portfolio.html", "Voir mes réalisations"]]]
  },
  {
    slug: "conseils-cosplay-violet-evergarden-maquillage",
    date: "2026-12-11",
    titre: "Cosplay Violet Evergarden : le maquillage pas à pas",
    title: "Cosplay Violet Evergarden : le maquillage pas à pas | FreyAge",
    description: "Teint lumineux, grand regard calme, lèvres à peine rosées : le maquillage d'un cosplay Violet Evergarden pas à pas, et les détails qui font le personnage.",
    resume: "Teint lumineux, grand regard calme, lèvres à peine rosées : retrouver le visage de Violet, pas à pas.",
    image: { src: "assets/conseils/cosplay-violet-machine.jpg", w: 1200, h: 800, alt: "Cosplay de Violet Evergarden assise dans l'herbe, penchée sur une machine à écrire orange", legende: "Violet et sa machine à écrire." },
    intro: "Violet Evergarden, c'est un visage calme, un grand regard clair et presque pas de couleur. C'est ce qui rend son maquillage délicat&nbsp;: il doit se voir en photo, sans que l'on ait l'air maquillée. Je l'ai incarnée le temps d'un shooting. Voici comment retrouver son visage.",
    sections: [
      ["Les détails qui font Violet", `${ul([
          "<strong>Le regard</strong>&nbsp;: de grands yeux bleus, doux et un peu absents.",
          "<strong>Les cheveux</strong>&nbsp;: blonds, avec une frange, tressés et relevés par des rubans rouges.",
          "<strong>La broche émeraude</strong>, au col&nbsp;: la pièce à ne surtout pas oublier.",
          "<strong>Les mains de métal</strong> et la machine à écrire, qui racontent son histoire en une seule photo."
        ])}
        ${fig({ src: "assets/conseils/cosplay-violet-broche.jpg", w: 1200, h: 800, alt: "Gros plan sur la broche émeraude portée au col d'une chemise blanche à jabot", legende: "La broche émeraude, impossible de l'oublier." })}`],
      ["Le teint : lumineux, presque nu", ul([
        "Un fond de teint fluide, exactement à votre teinte, en couche très fine. Inutile de vous pâlir&nbsp;: c'est un teint bien uniforme qui donne l'effet «&nbsp;animé&nbsp;».",
        "Un peu de correcteur sous les yeux et autour du nez.",
        "Une poudre très fine, seulement sur la zone T.",
        "Un blush rose pâle, posé haut sur les joues. Pas de bronzer, pas de contour marqué."
      ])],
      ["Les sourcils : droits et tout doux", `<p>L'air impassible de Violet vient beaucoup de ses sourcils. Brossez-les, puis dessinez-les assez droits, sans angle, un ton plus foncé que la perruque. Si les vôtres sont bruns, un mascara à sourcils blond suffit à les adoucir.</p>`],
      ["Les yeux : grands et calmes", `<ol>
          <li>Un fard beige satiné sur toute la paupière.</li>
          <li>Un brun clair dans le creux, bien fondu.</li>
          <li>Un trait d'eye-liner brun, fin, prolongé de quelques millimètres presque à l'horizontale.</li>
          <li>Un crayon beige dans la muqueuse du bas, pour agrandir l'œil.</li>
          <li>Des faux cils en petites touffes, les plus longues au centre, et très peu de mascara en bas.</li>
        </ol>
        <p>Et les lentilles bleues&nbsp;? Elles sont facultatives. Si vous en portez, demandez conseil à un opticien, ne les prêtez jamais, et posez-les avant de vous maquiller.</p>`],
      ["Les lèvres : à peine rosées", `<p>Un rose naturel, posé au centre puis estompé du bout du doigt. Pas de contour, pas de brillant.</p>`],
      ["Perruque, broche, gants : l'ordre compte", `<ol>
          <li>La chemise à col, avant le maquillage, pour ne pas tout abîmer en l'enfilant.</li>
          <li>Le maquillage.</li>
          <li>La perruque, puis une touche de poudre sous la frange.</li>
          <li>La veste et la broche.</li>
          <li>Les gants en tout dernier&nbsp;: avec des mains de métal, on ne peut plus rien retoucher&nbsp;!</li>
        </ol>`],
      ["L'expression fait le reste", `<p>Au début de l'histoire, Violet ne comprend pas les émotions. Puis, peu à peu, elle apprend à sourire. Pendant votre shooting, jouez les deux&nbsp;: un regard au loin, sans expression, puis un vrai sourire. Avec le même maquillage, les photos n'ont plus rien à voir.</p>
        ${fig({ src: "assets/conseils/cosplay-violet-chat.jpg", w: 1200, h: 800, alt: "Cosplay de Violet Evergarden souriante, un chat noir avec une pâquerette sur la tête dans les bras", legende: "Violet sourit enfin. Le chat, lui, garde son sérieux." })}`]
    ],
    cta: ["Violet, ou un autre personnage&nbsp;?", "Dites-moi qui vous voulez incarner&nbsp;: je vous maquille à Mérignac, près de Bordeaux, pour votre convention ou votre shooting. 95&nbsp;€, environ 1&nbsp;h&nbsp;30.",
      [["index.html?prestation=Maquillage%20cosplay#rdv", "Réserver un maquillage cosplay"], ["conseils-maquillage-cosplay-bordeaux.html", "Tous mes conseils de maquillage cosplay"], ["portfolio.html", "Voir mes réalisations"]]]
  },
  {
    slug: "conseils-maquillage-cosplay-convention",
    date: "2026-12-11",
    titre: "Convention cosplay : faire tenir son maquillage toute la journée",
    title: "Faire tenir son maquillage en convention cosplay | FreyAge",
    description: "Chaleur, perruque, photos : comment faire tenir un maquillage cosplay toute une journée de convention, la trousse de retouche à emporter et le démaquillage du soir.",
    resume: "Chaleur, perruque, photos : les bons gestes du matin, la trousse à emporter et le démaquillage du soir.",
    image: { src: "assets/conseils/cosplay-violet-clairiere.jpg", w: 1200, h: 800, alt: "Cosplay de Violet Evergarden assise dans l'herbe, jupe blanche étalée, à côté d'une machine à écrire orange", legende: "En forêt comme en convention, tout se joue à la préparation." },
    intro: "Une convention, c'est une journée entière debout, sous une perruque qui tient chaud, avec des dizaines de photos. Votre maquillage doit suivre. Voici comment le préparer, l'entretenir et l'enlever.",
    sections: [
      ["Le matin : préparer la peau", `<p>Nettoyez votre visage, puis hydratez-le avec une crème légère. Attendez dix minutes avant de commencer&nbsp;: sur une crème encore humide, le fond de teint glisse. Et gardez les nouveautés pour un autre jour, on ne découvre pas un produit le matin d'une convention.</p>`],
      ["Fixer en couches fines", `<p>Une couche épaisse craque, plusieurs couches fines tiennent.</p>
        ${ul([
          "<strong>Sur les paupières</strong>&nbsp;: une base, puis les fards. Sans elle, la couleur file dans le pli.",
          "<strong>Sur le teint</strong>&nbsp;: peu de fond de teint, de la poudre là où ça brille, un voile de spray fixateur, et on recommence si besoin.",
          "<strong>Sur les joues</strong>&nbsp;: un blush crème, puis un blush poudre par-dessus.",
          "<strong>Sur les yeux</strong>&nbsp;: un eye-liner et un mascara waterproof, surtout si vous allez voir la fin d'un animé triste."
        ])}`],
      ["S'habiller dans le bon ordre", `<ol>
          <li>Tout ce qui passe par la tête, avant le maquillage.</li>
          <li>Le maquillage, avec une vieille chemise ouverte sur les épaules pour protéger le costume.</li>
          <li>Le filet et la perruque, puis un peu de poudre au bord du front.</li>
          <li>Les accessoires, et les gants en dernier.</li>
          <li>Le rouge à lèvres, juste avant de sortir… et après le petit-déjeuner&nbsp;!</li>
        </ol>`],
      ["Tenir toute la journée", ul([
        "Tamponnez la transpiration avec un mouchoir, sans frotter.",
        "Passez un papier buvard avant de remettre de la poudre, sinon elle fait des plaques.",
        "Buvez à la paille pour garder vos lèvres.",
        "Sortez prendre l'air de temps en temps&nbsp;: une pause au frais vaut mieux que trois retouches.",
        "Si vous portez un masque ou une fausse barbe, vérifiez les bords dans un miroir avant chaque photo."
      ])],
      ["La trousse de retouche", `<p>Elle tient dans une petite pochette&nbsp;:</p>
        ${ul([
          "des papiers buvards et une poudre compacte&nbsp;;",
          "des cotons-tiges et un mini-démaquillant, pour gommer une coulure sans tout refaire&nbsp;;",
          "la colle à faux cils&nbsp;;",
          "des pastilles adhésives de rechange, si vous portez des <a href=\"conseils-poser-press-on.html\">press-on</a>&nbsp;;",
          "votre rouge à lèvres&nbsp;;",
          "un mini spray fixateur&nbsp;;",
          "des épingles à cheveux, pour la perruque&nbsp;;",
          "une photo de votre personnage, pour vérifier les détails."
        ])}`],
      ["Paillettes et colle : les bons réflexes", `<p>Autour des yeux, n'utilisez que des paillettes cosmétiques&nbsp;: celles des loisirs créatifs sont trop coupantes. Pareil pour la colle, choisissez-la faite pour la peau. Et si ça pique ou si ça chauffe, on enlève.</p>`],
      ["Le soir : tout enlever en douceur", `<p>Commencez par les yeux, avec un démaquillant biphasé&nbsp;: posez le coton trente secondes, puis glissez, sans frotter. Pour le teint, une huile ou un baume, puis un nettoyant doux. Finissez par une bonne couche de crème.</p>
        <p>Après un week-end de maquillage, un <a href="soins-visage-merignac.html">soin du visage</a> fait beaucoup de bien.</p>`]
    ],
    cta: ["Et si vous arriviez déjà maquillé(e)&nbsp;?", "Je m'occupe de votre maquillage cosplay à Mérignac, près de Bordeaux&nbsp;: 95&nbsp;€, environ 1&nbsp;h&nbsp;30. Envoyez-moi votre personnage et la date de votre convention.",
      [["index.html?prestation=Maquillage%20cosplay#rdv", "Réserver un maquillage cosplay"], ["conseils-maquillage-cosplay-bordeaux.html", "Réussir son personnage, étape par étape"], ["conseils-cosplay-violet-evergarden-maquillage.html", "Le maquillage de Violet Evergarden"]]]
  },
  {
    slug: "conseils-maquillage-peau-mate",
    date: "2026-11-26",
    titre: "Peau mate : quel fond de teint et quelles couleurs de maquillage ?",
    title: "Peau mate : fond de teint, sous-ton et couleurs de maquillage | FreyAge",
    description: "Peau mate, teint mat ou fini mat ? Sous-ton doré ou olive, fond de teint, correcteur, blush, fards et rouges à lèvres : mes conseils pour sublimer une peau mate, femme ou homme.",
    resume: "Sous-ton doré ou olive, fond de teint, correcteur et couleurs : tout pour sublimer une peau mate.",
    intro: "Une peau mate est une carnation intermédiaire, ni très claire ni foncée, qui bronze facilement et rougit peu. Elle a souvent un joli reflet doré ou olive… à condition de ne pas l'éteindre avec un fond de teint trop rose ou des couleurs trop pâles.",
    sections: [
      ["Peau mate, teint mat, fini mat : de quoi parle-t-on ?", `<p>On confond souvent les trois. La <strong>peau mate</strong>, c'est la couleur de la peau&nbsp;: une carnation dorée ou olive, entre claire et foncée. Le <strong>fini mat</strong>, lui, désigne un maquillage sans brillance, qui convient à toutes les carnations. On peut donc avoir la peau mate et préférer un fini lumineux.</p>`],
      ["Doré ou olive : trouver son sous-ton", `<p>Les peaux mates ont le plus souvent l'un de ces deux sous-tons&nbsp;:</p>
        ${ul([
          "<strong>doré</strong>&nbsp;: un reflet chaud, jaune ou pêche, qui s'illumine avec l'or&nbsp;;",
          "<strong>olive</strong>&nbsp;: un reflet légèrement vert ou gris, très fréquent sur les peaux mates. Sur ces peaux, un fond de teint rosé paraît orange ou gris."
        ])}
        <p>Pour vous repérer, approchez de votre visage un tissu blanc pur puis un tissu crème, à la lumière du jour&nbsp;: si le crème vous flatte davantage, votre sous-ton est plutôt chaud ou olive.</p>`],
      ["Choisir son fond de teint", ul([
        "Cherchez les teintes présentées comme «&nbsp;olive&nbsp;», «&nbsp;golden&nbsp;» ou «&nbsp;warm&nbsp;», et évitez les teintes rosées.",
        "Testez sur la mâchoire, à la lumière du jour&nbsp;: la bonne teinte disparaît, sans démarcation avec le cou.",
        "Une peau mate bronze vite&nbsp;: gardez une teinte pour l'hiver et une pour l'été, et mélangez-les entre les deux saisons.",
        "Côté texture, un fluide léger ou une crème teintée suffit souvent pour unifier le teint."
      ])],
      ["Corriger sans griser", `<p>Les cernes des peaux mates sont souvent bruns ou légèrement violacés. Un correcteur pêche ou abricot les neutralise mieux qu'un correcteur très clair, qui laisse un halo gris. Posez-le en petite quantité, tapotez, puis passez le fond de teint par-dessus.</p>`],
      ["Les couleurs qui subliment une peau mate", ul([
        "<strong>Le blush</strong>&nbsp;: abricot, pêche, terracotta ou rose chaud.",
        "<strong>Le bronzer et l'enlumineur</strong>&nbsp;: un bronzer doré, sans reflet gris, et un enlumineur or ou champagne plutôt qu'argenté.",
        "<strong>Les yeux</strong>&nbsp;: bronze, cuivre, or, kaki, prune ou brun chocolat. Un trait d'eye-liner brun ou noir intensifie le regard.",
        "<strong>Les lèvres</strong>&nbsp;: nude caramel, terracotta, rouge brique, framboise ou bordeaux.",
        "<strong>À éviter</strong>&nbsp;: les nudes trop beiges ou trop pâles, qui éteignent le teint, et les poudres blanches."
      ])],
      ["Et pour les hommes à la peau mate ?", `<p>Pour un teint unifié et naturel, une crème teintée ou un correcteur léger au sous-ton doré, posé seulement sur les cernes ou les rougeurs, suffit. Une poudre transparente sur la zone T retire les brillances sans effet maquillé. Le jour d'un mariage, c'est ce que propose l'option <a href="mariage.html">Correctif époux</a>.</p>`]
    ],
    cta: ["Un maquillage pensé pour votre carnation", "Pendant un rendez-vous, je choisis avec vous la teinte, le sous-ton et les couleurs qui illuminent votre peau mate. Et pour apprendre à le faire seule, le cours d'auto-maquillage reprend tout avec vos produits.",
      [["index.html#rdv", "Prendre rendez-vous"], ["maquillage-toutes-carnations.html", "Le maquillage pour toutes les carnations"], ["conseils-fond-de-teint-peau-noire-metisse.html", "Le fond de teint pour peau noire ou métissée"]]]
  },
  {
    slug: "conseils-maquillage-peau-mature",
    titre: "Maquillage peau mature : textures, techniques et couleurs à privilégier",
    title: "Maquillage peau mature : textures, techniques et couleurs | FreyAge",
    description: "Textures fluides, teint lumineux, fards satinés, sourcils et lèvres : mes conseils de maquilleuse pour un maquillage de peau mature qui illumine sans marquer.",
    resume: "Textures fluides, teint lumineux, fards satinés et couleurs douces : illuminer sans marquer les ridules.",
    intro: "Avec les années, la peau devient plus fine et plus sèche, les traits se relâchent un peu, et les produits d'avant ne réagissent plus de la même façon. Il ne s'agit pas de «&nbsp;cacher&nbsp;»&nbsp;: l'objectif est d'illuminer, avec des textures et des gestes adaptés.",
    sections: [
      ["Préparer la peau : la moitié du résultat", `<p>Une peau mature manque souvent d'hydratation, et c'est ce qui fait marquer le fond de teint dans les ridules. Avant de vous maquiller, appliquez un soin hydratant riche et laissez-le pénétrer quelques minutes. Un soin contour des yeux et un baume sur les lèvres font aussi toute la différence.</p>
        <p>Une base lissante ou hydratante, posée seulement sur les zones qui en ont besoin, aide ensuite le maquillage à tenir sans se loger dans les plis.</p>`],
      ["Les textures à privilégier", `${ul([
          "<strong>Le fond de teint</strong>&nbsp;: fluide ou sérum, au fini satiné ou lumineux. Il épouse la peau au lieu de la figer.",
          "<strong>Le correcteur</strong>&nbsp;: crémeux et hydratant, en petite quantité. Trop de produit sous les yeux marque les plis.",
          "<strong>Le blush et l'enlumineur</strong>&nbsp;: en crème ou en stick, ils fondent dans la peau.",
          "<strong>La poudre</strong>&nbsp;: très fine, et seulement sur la zone T si elle brille."
        ])}
        <p>À éviter&nbsp;: les fonds de teint très couvrants et très mats, la poudre épaisse sur tout le visage et les fards secs à grosses paillettes sur la paupière.</p>`],
      ["Les bons gestes pour le teint", ul([
        "Posez le fond de teint en couche fine au centre du visage, puis estompez vers l'extérieur avec une éponge humide ou du bout des doigts&nbsp;: leur chaleur le fait fondre.",
        "Corrigez seulement là où c'est nécessaire&nbsp;: cernes, rougeurs, taches.",
        "Tapotez le correcteur plutôt que de l'étirer.",
        "Si une ridule marque, tapotez l'excédent avec l'éponge propre."
      ])],
      ["Les yeux : ouvrir le regard", `${ul([
          "Une base pour paupières évite que le fard se loge dans les plis.",
          "Préférez des fards mats ou satinés, dans des tons taupe, brun doux, bronze ou prune. Un léger satiné au centre de la paupière reste très flatteur.",
          "Un crayon estompé au ras des cils supérieurs densifie le regard sans le durcir, mieux qu'un eye-liner liquide très graphique.",
          "Recourbez les cils et misez sur un mascara allongeant sur les cils du haut. En bas, très peu de produit, ou pas du tout."
        ])}
        <p>Si votre paupière tombe un peu, retrouvez les gestes adaptés dans l'article sur les <a href="conseils-maquillage-paupieres-tombantes.html">paupières tombantes ou sans pli</a>.</p>`],
      ["Les sourcils, un lifting naturel", `<p>Avec le temps, les sourcils s'affinent ou blanchissent. Les redessiner donne immédiatement de la structure au visage. Choisissez un crayon ou une poudre légèrement plus clair que vos cheveux s'ils sont foncés, ou un taupe doux s'ils sont gris ou blancs. Dessinez par petits traits, comme des poils, puis brossez les sourcils vers le haut avec un gel teinté ou transparent.</p>`],
      ["Les couleurs qui illuminent", ul([
        "<strong>Le blush</strong>&nbsp;: rose pêche, bois de rose ou abricot, posé sur le haut des pommettes et estompé vers les tempes pour remonter le visage.",
        "<strong>L'enlumineur</strong>&nbsp;: un reflet nacré discret, sur le haut des pommettes seulement, jamais sur les zones ridées.",
        "<strong>Les lèvres</strong>&nbsp;: rose framboise, rose nude, corail ou rouge doux. Un crayon de la même teinte autour de la bouche empêche le rouge à lèvres de filer dans les petites ridules.",
        "<strong>À éviter</strong>&nbsp;: les nudes trop beiges ou trop pâles, qui éteignent le teint."
      ])],
      ["Fixer sans dessécher", `<p>Plutôt qu'une couche de poudre, terminez par une brume fixante ou hydratante&nbsp;: le maquillage tient et la peau garde son éclat. Dans la journée, un papier matifiant suffit pour les retouches.</p>`]
    ],
    cta: ["Un maquillage adapté à votre peau", "Pour une occasion, je vous maquille avec des textures choisies pour votre peau. Pour apprendre les bons gestes au quotidien, le cours d'auto-maquillage reprend tout cela avec vos propres produits. Et pour préparer la peau, le soin du visage ou le rituel repulpant lui redonnent confort et éclat.",
      [["index.html#rdv", "Prendre rendez-vous"], ["cours-maquillage-merignac.html", "Les cours d'auto-maquillage"], ["soins-visage-merignac.html", "Les soins du visage"]]]
  },
  {
    slug: "conseils-fond-de-teint-peau-noire-metisse",
    titre: "Peau noire ou métissée : bien choisir son fond de teint",
    modifie: "2026-11-26",
    title: "Fond de teint peau noire, métissée ou foncée : bien le choisir | FreyAge",
    description: "Sous-ton, test sur la mâchoire, effet gris, taches, poudre et flash : mes conseils de maquilleuse pour choisir un fond de teint sur peau noire, foncée ou métissée.",
    resume: "Sous-ton, test sur la mâchoire, effet gris, taches et flash : les repères pour trouver la bonne teinte.",
    intro: "Un fond de teint trop clair, trop rosé ou qui grise le visage : c'est la remarque que j'entends le plus souvent chez les clientes à la peau noire ou métissée. Bonne nouvelle, quelques repères suffisent pour trouver la bonne teinte.",
    sections: [
      ["1. Trouver votre sous-ton", `<p>La teinte, c'est la profondeur de votre peau&nbsp;: claire, moyenne ou foncée. Le sous-ton, c'est la couleur qui se trouve en dessous, et c'est lui qui fait la différence. Sur les peaux noires et métissées, on rencontre souvent&nbsp;:</p>
        ${ul([
          "<strong>un sous-ton doré ou jaune</strong>&nbsp;: la peau s'illumine avec l'or&nbsp;;",
          "<strong>un sous-ton olive</strong>&nbsp;: un fond légèrement vert ou gris&nbsp;;",
          "<strong>un sous-ton rouge ou cuivré</strong>&nbsp;: une chaleur rosée ou acajou, surtout sur les peaux foncées&nbsp;;",
          "<strong>un sous-ton neutre</strong>&nbsp;: un équilibre entre les deux."
        ])}
        <p>Un repère simple&nbsp;: à la lumière du jour, comparez un bijou doré et un bijou argenté contre votre peau. Celui qui vous illumine le plus vous oriente vers un sous-ton chaud ou plus froid.</p>`],
      ["2. Tester au bon endroit, à la bonne lumière", `<p>Le dos de la main n'a pas la même couleur que le visage. Testez deux ou trois teintes en bandes fines sur la mâchoire, en descendant un peu sur le cou, puis regardez à la lumière du jour, près d'une fenêtre. La bonne teinte est celle qui disparaît, sans démarcation avec le cou.</p>
        <p>Beaucoup de visages ont plusieurs nuances&nbsp;: le front et le pourtour du visage sont souvent plus foncés que le centre. Dans ce cas, n'hésitez pas à utiliser deux teintes, ou à mélanger deux fonds de teint.</p>`],
      ["3. Éviter l'effet gris", `<p>L'effet gris, ou «&nbsp;cendré&nbsp;», vient presque toujours d'une teinte trop claire, d'un sous-ton trop rosé ou d'une poudre blanche. Si votre fond de teint ternit votre visage une fois posé, ne cherchez pas à le rattraper avec plus de produit&nbsp;: changez de teinte ou de sous-ton.</p>`],
      ["4. Corriger les taches avant le fond de teint", `<p>Les taches pigmentaires et les cernes bruns ou violacés sont fréquents sur les peaux foncées. Un correcteur pêche ou orangé, posé en petite quantité uniquement sur la zone à corriger, neutralise le brun ou le violet. Le fond de teint vient ensuite, plus léger&nbsp;: il n'a plus besoin de tout couvrir.</p>`],
      ["5. Poudre et photos : attention au flash", `<p>Certaines poudres libres très blanches, dites «&nbsp;HD&nbsp;», renvoient la lumière du flash et laissent des traces claires sur les photos. Pour un mariage ou une soirée photographiée, préférez une poudre teintée, proche de votre carnation, posée seulement là où la peau brille.</p>`],
      ["6. Blush, bronzer et lèvres", `<p>Sur les peaux noires et métissées, les couleurs riches ressortent magnifiquement&nbsp;: terracotta, prune, framboise, bronze, cuivre. Les blushs très pâles et les enlumineurs argentés ont tendance à blanchir le teint&nbsp;: préférez des reflets dorés ou cuivrés.</p>`],
      ["Vos questions", `<h3>Et si j'ai la peau mate&nbsp;?</h3>
        <p>Les peaux mates ont leurs propres repères, avec un sous-ton souvent doré ou olive&nbsp;: je leur consacre un article entier, <a href="conseils-maquillage-peau-mate.html">Peau mate&nbsp;: quel fond de teint et quelles couleurs de maquillage&nbsp;?</a></p>
        <h3>Comment trouver son sous-ton sur une peau noire&nbsp;?</h3>
        <p>Regardez votre peau à la lumière du jour, sans maquillage. Un reflet rouge ou acajou indique un sous-ton rouge, un reflet jaune ou doré un sous-ton doré, et un léger reflet vert ou gris un sous-ton olive. Le test du bijou doré ou argenté aide aussi&nbsp;: celui qui vous illumine le plus vous oriente.</p>
        <h3>Pourquoi mon fond de teint grise-t-il sur ma peau foncée&nbsp;?</h3>
        <p>Le plus souvent, la teinte est trop claire ou trop rosée, ou la poudre est trop blanche. Choisissez une teinte qui disparaît sur la mâchoire, avec le bon sous-ton, et une poudre teintée.</p>
        <h3>Fond de teint mat ou lumineux pour une peau noire&nbsp;?</h3>
        <p>Les deux fonctionnent. Un fini mat convient aux peaux grasses et aux longues journées, un fini satiné ou lumineux aux peaux sèches. Sur une peau mixte, on peut matifier seulement la zone T.</p>
        <h3>Un fond de teint waterproof, c'est utile&nbsp;?</h3>
        <p>Pour un mariage, une soirée dansante ou l'été, un fond de teint longue tenue ou résistant à l'eau tient mieux à la chaleur et aux émotions. Au quotidien, ce n'est pas indispensable&nbsp;: une bonne base et une fixation légère suffisent.</p>`]
    ],
    cta: ["Envie d'être conseillée en direct&nbsp;?", "Pendant un rendez-vous maquillage, je choisis avec vous la teinte et le sous-ton qui vous vont. Et pour apprendre à le faire seule avec vos propres produits, le cours d'auto-maquillage est fait pour ça.",
      [["index.html#rdv", "Prendre rendez-vous"], ["maquillage-toutes-carnations.html", "Le maquillage pour toutes les carnations"], ["cours-maquillage-merignac.html", "Les cours d'auto-maquillage"]]]
  },
  {
    slug: "conseils-maquillage-mariee-orientale",
    titre: "Mariée orientale : préparer un maquillage pour chaque tenue",
    title: "Maquillage de mariée orientale : un look pour chaque tenue | FreyAge",
    description: "Caftan, takchita, karakou, robe blanche : comment préparer vos maquillages de mariée orientale, réussir l'essai et faire tenir le maquillage toute la fête.",
    resume: "Caftan, takchita, robe blanche : préparer ses looks, réussir l'essai et faire tenir le maquillage toute la fête.",
    intro: "Un mariage oriental, c'est souvent plusieurs tenues, une fête qui dure tard dans la nuit et, parfois, une soirée du henné en plus. Voici comment je prépare les maquillages avec mes mariées, pour être belle à chaque passage.",
    sections: [
      ["Faire la liste des tenues", `<p>Tout commence par l'ordre de passage&nbsp;: caftan, takchita, karakou, robe kabyle, keswa, robe blanche… Pour chaque tenue, notez sa couleur principale, ses broderies (or, argent, perles) et les bijoux qui l'accompagnent. Le maquillage se construit à partir de là.</p>`],
      ["Une base commune, un regard qui évolue", `<p>On ne refait pas tout le maquillage à chaque changement. Le teint reste le même du début à la fin&nbsp;: il doit tenir des heures. Ce qui change, ce sont surtout les yeux et les lèvres&nbsp;:</p>
        ${ul([
          "un regard doux et lumineux pour une tenue claire ou la robe blanche&nbsp;;",
          "un regard plus intense, doré ou bronze, pour les tenues brodées d'or&nbsp;;",
          "des lèvres qui suivent la tenue&nbsp;: nude, rouge profond, prune ou bordeaux&nbsp;;",
          "un khôl ou un eye-liner renforcé pour la tenue la plus traditionnelle, si vous le souhaitez."
        ])}`],
      ["Bien préparer l'essai", `<p>L'essai est le moment où l'on valide chaque look. Pour qu'il soit vraiment utile, apportez&nbsp;:</p>
        ${ul([
          "des photos de chaque tenue, prises à la lumière du jour&nbsp;;",
          "les bijoux principaux, ou leurs photos&nbsp;;",
          "vos inspirations&nbsp;: des photos de mariées ou de maquillages que vous aimez&nbsp;;",
          "l'ordre de passage des tenues et les horaires de la fête, même approximatifs."
        ])}
        <p>Pendant l'essai, on pose le teint de base, puis on fait évoluer le regard et les lèvres pour voir le rendu de chaque étape. Prenez des photos, avec et sans flash.</p>`],
      ["Faire tenir le maquillage toute la nuit", `<p>Chaleur, danse, émotion, embrassades&nbsp;: le maquillage d'une mariée orientale est mis à rude épreuve. Pour qu'il tienne&nbsp;:</p>
        ${ul([
          "une peau bien préparée et hydratée dans les semaines qui précèdent&nbsp;;",
          "une base adaptée à votre type de peau, puis un fond de teint longue tenue&nbsp;;",
          "une fixation en couches fines plutôt qu'une épaisse couche de poudre&nbsp;;",
          "un mascara et un eye-liner waterproof&nbsp;;",
          "un kit retouche à portée de main&nbsp;: papier matifiant, poudre et rouge à lèvres de chaque tenue."
        ])}`],
      ["Penser à la soirée du henné", `<p>La soirée du henné a souvent lieu la veille ou quelques jours avant. Choisissez un maquillage assorti à la tenue, mais plus léger que celui du jour&nbsp;J, pour garder l'effet de surprise pour le mariage. Et évitez tout nouveau soin ou produit dans les jours qui précèdent.</p>`],
      ["Prévoir le temps de maquillage", `<p>Chaque changement de maquillage demande un moment&nbsp;: prévoyez-le dans le planning de la journée, avec la personne qui vous aide à vous habiller. Nous fixons ensemble la durée de chaque étape pendant l'essai, pour que tout s'enchaîne sans stress.</p>`]
    ],
    cta: ["Vous préparez votre mariage oriental&nbsp;?", "Je vous accompagne de l'essai à la fin de la fête, à Mérignac et autour de Bordeaux, avec un devis sur mesure selon vos tenues et le nombre de personnes à maquiller.",
      [["contact.html?objet=mariee", "Demander un devis"], ["mariage-oriental.html", "Le maquillage de mariage oriental"]]]
  },
  {
    slug: "conseils-preparer-sa-peau-avant-mariage",
    titre: "Préparer sa peau avant le mariage : le calendrier des 3 derniers mois",
    title: "Préparer sa peau avant le mariage : le calendrier sur 3 mois | FreyAge",
    description: "Un soin du visage par mois, l'essai, la dernière semaine et la veille : le calendrier pour arriver au mariage avec une peau reposée et un maquillage qui tient.",
    resume: "Un soin du visage par mois, l'essai, la dernière semaine et la veille : le calendrier d'une peau reposée le jour J.",
    intro: "Le plus beau maquillage tient mieux sur une peau reposée et hydratée. Pas besoin d'une routine compliquée&nbsp;: l'essentiel est de commencer assez tôt et de ne rien changer au dernier moment. Voici le calendrier que je conseille à mes mariées.",
    sections: [
      ["3 mois avant : poser les bases", ul([
        "Adoptez une routine simple, matin et soir&nbsp;: un nettoyant doux, un soin hydratant adapté à votre peau, et une protection solaire le matin.",
        "Buvez régulièrement et soignez votre sommeil&nbsp;: ça se voit sur la peau.",
        "<strong>Prévoyez un soin du visage par mois jusqu'au mariage.</strong> C'est la régularité qui fait la différence&nbsp;: votre peau s'habitue, gagne en éclat, et on ajuste le soin au fil des séances selon ses besoins.",
        "Si vous pensez au plasma froid, parlez-m'en dès maintenant&nbsp;: après un diagnostic, nous verrons ensemble s'il vous convient et à quel moment le programmer, pour que votre peau soit reposée le jour&nbsp;J."
      ])],
      ["1 à 2 mois avant : l'essai maquillage", ul([
        "Faites votre essai maquillage, idéalement avec votre coiffure, ou une photo de la coiffure prévue.",
        "Signalez-moi toute allergie, réaction ou produit que votre peau n'aime pas.",
        "Notez ce que vous voulez garder ou ajuster&nbsp;: un essai supplémentaire est possible si besoin."
      ])],
      ["2 à 3 semaines avant : ne plus rien changer", ul([
        "Évitez tout nouveau produit de soin ou de maquillage&nbsp;: ce n'est pas le moment de découvrir une allergie.",
        "Pas de gommage fort ni de soin agressif à l'approche du mariage. Pour l'épilation du visage, faites-la quelques jours avant, pas la veille.",
        "Programmez votre dernier soin mensuel environ une semaine avant le mariage, pour profiter de son éclat sans risque de rougeur."
      ])],
      ["La semaine du mariage", ul([
        "Hydratez bien votre peau, matin et soir, sans changer de produits.",
        "Limitez le soleil, ou protégez-vous bien.",
        "Préparez votre trousse de retouche&nbsp;: le rouge à lèvres du jour&nbsp;J, de la poudre et du papier matifiant."
      ])],
      ["La veille et le jour J", ul([
        "La veille&nbsp;: un démaquillage soigneux, un soin hydratant et, si possible, une bonne nuit.",
        "Le matin&nbsp;: un visage propre et hydraté, sans fond de teint ni autobronzant, et un baume sur les lèvres. Je m'occupe du reste."
      ])]
    ],
    cta: ["Prendre soin de votre peau avant le grand jour", "Je vous reçois à Mérignac pour l'essai et le maquillage de mariée, à Bruges pour le plasma froid, et à l'une ou l'autre adresse pour votre soin du visage mensuel.",
      [["mariage.html", "Voir les formules mariée"], ["soins-visage-merignac.html", "Les soins du visage"], ["plasma-froid.html", "Le plasma froid"]]]
  },
  {
    slug: "conseils-maquillage-paupieres-tombantes",
    titre: "Paupières tombantes ou sans pli : mes astuces de maquillage",
    title: "Maquiller des paupières tombantes ou sans pli : astuces | FreyAge",
    description: "Faux pli, fards mats, eye-liner adapté, cils recourbés : mes astuces de maquilleuse pour mettre en valeur des paupières tombantes ou sans pli.",
    resume: "Faux pli, fards mats, eye-liner adapté et cils recourbés : un maquillage qui se voit les yeux ouverts.",
    intro: "Vous passez du temps sur votre fard… et il disparaît dès que vous ouvrez les yeux&nbsp;? C'est le cas de beaucoup de paupières tombantes ou sans pli. La solution&nbsp;: maquiller pour les yeux ouverts, pas pour les yeux fermés.",
    sections: [
      ["La règle d'or : maquiller les yeux ouverts", `<p>Regardez-vous de face, les yeux ouverts, dans un miroir à hauteur du visage. Repérez la partie de la paupière qui reste visible&nbsp;: c'est elle qu'on travaille en priorité. Ce qui est caché quand l'œil est ouvert n'a pas besoin de beaucoup de produit.</p>`],
      ["Une base pour éviter les traces", `<p>Sur une paupière tombante, la peau du dessus touche la paupière mobile, et le fard a tendance à marquer le pli ou à se reporter. Une base pour paupières, posée en couche fine, fixe le fard et évite ces traces.</p>`],
      ["Paupières tombantes : créer un faux pli", ul([
        "Posez une couleur de transition mate, un peu plus foncée que votre peau, légèrement au-dessus du pli naturel et les yeux ouverts&nbsp;: elle dessine un «&nbsp;faux pli&nbsp;» visible.",
        "Gardez les fards irisés pour le centre de la paupière mobile et le coin interne&nbsp;: sur la partie tombante, ils accentuent le relief.",
        "Étirez le fard vers l'extérieur et vers le haut, en direction de la fin du sourcil, pour remonter le regard."
      ])],
      ["Paupières sans pli : jouer sur le dégradé", ul([
        "Construisez le fard en dégradé&nbsp;: la teinte la plus foncée au ras des cils, puis de plus en plus claire en remontant. Le dégradé reste visible les yeux ouverts, même sans pli.",
        "Montez le fard un peu plus haut que vous ne le pensez, et vérifiez toujours les yeux ouverts.",
        "Une touche de fard lumineux ou de paillettes au centre de la paupière ouvre le regard."
      ])],
      ["L'eye-liner adapté", ul([
        "Pour des paupières tombantes&nbsp;: un trait fin au ras des cils, puis une pointe tracée les yeux ouverts, qui suit l'angle de la paupière. Elle reste visible au lieu de se «&nbsp;casser&nbsp;».",
        "Pour des paupières sans pli&nbsp;: un trait un peu plus épais vers l'extérieur, car une partie se cache quand l'œil est ouvert.",
        "Un crayon passé au ras des cils supérieurs, par en dessous, densifie le regard sans prendre de place sur la paupière."
      ])],
      ["Les cils, vos meilleurs alliés", `<p>Recourbez les cils avant le mascara&nbsp;: ils dégagent la paupière et ouvrent l'œil. Un mascara waterproof garde mieux la courbe, surtout sur des cils droits. Pour une occasion, des faux-cils fins, plus longs vers l'extérieur ou posés en petites touffes, agrandissent le regard sans l'alourdir.</p>`]
    ],
    cta: ["Apprendre les gestes sur vos propres yeux", "Pendant un cours d'auto-maquillage, je vous montre les gestes adaptés à la forme de vos yeux, avec vos produits, pour les refaire facilement seule.",
      [["cours-maquillage-merignac.html", "Voir les cours d'auto-maquillage"], ["index.html#rdv", "Prendre rendez-vous"]]]
  }
];

function nav(courant) {
  const liens = [["prestations.html", "Prestations"], ["portfolio.html", "Portfolio"], ["conseils.html", "Conseils"], ["mariage.html", "Mariée"], ["index.html#questions", "FAQ"], ["carte-cadeau.html", "Carte cadeau"], ["cahe.html", "Produits CAHÉ"], ["contact.html", "Contact"]];
  return liens.map(([h, t]) => `      <a href="${h}"${h === courant ? ' aria-current="page"' : ""}>${t}</a>`).join("\n") + '\n      <a class="nav-rdv" href="index.html#rdv">Prendre rendez-vous</a>';
}

const LOGO = { src: "assets/logo.png", w: 458, h: 480, alt: "Logo FreyAge : une rune dorée au-dessus de deux ailes" };

function page({ fichier, title, description, ogType, jsonld, courant, main, image = LOGO }) {
  const url = SITE + fichier;
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'sha256-N9v3EnPaUyp6HvI/g75KoK11mUw7quk1fPSwEhREnaU=' https://static.cloudflareinsights.com https://tracker.metricool.com https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://tracker.metricool.com; font-src 'self'; connect-src 'self' https://formspree.io https://www.googleapis.com https://cloudflareinsights.com; frame-src https://challenges.cloudflare.com; object-src 'none'; base-uri 'self'; form-action 'self' https://formspree.io">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="FreyAge">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${SITE + image.src}">
  <meta property="og:image:width" content="${image.w}">
  <meta property="og:image:height" content="${image.h}">
  <meta property="og:image:alt" content="${esc(image.alt)}">
  <meta name="theme-color" content="#566A4D">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <script>document.documentElement.className = "js";</script>
  <link rel="stylesheet" href="css/style.css">
  <script type="application/ld+json">
${JSON.stringify(jsonld, null, 2).replace(/^/gm, "  ")}
  </script>
</head>
<body>
  <a class="skip" href="#contenu">Aller au contenu</a>

  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <symbol id="rune" viewBox="0 0 420 800">
      <path d="M20 16V784M20 264 340 32M20 404 396 164" fill="none" stroke="currentColor" stroke-width="48" stroke-linecap="round"/>
    </symbol>
  </svg>

  <header class="site-header">
    <a class="brand" href="index.html" aria-label="FreyAge, accueil">
      <img src="assets/logo-mark.png" alt="" width="64" height="62">
      <span>FreyAge</span>
    </a>
    <button type="button" class="menu-bouton" aria-expanded="false" aria-controls="menu-principal"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>Menu</span></button>
    <nav id="menu-principal" aria-label="Navigation principale">
${nav(courant)}
    </nav>
    <a class="btn btn-small" href="index.html#rdv">Prendre rendez-vous</a>
  </header>

  <main id="contenu" class="section">
${main}
  </main>

  <footer class="site-footer">
    <div class="wrap footer-inner">
      <span>© FreyAge</span>
      <span class="footer-liens"><a href="acces.html">Accès</a><a href="mentions-legales.html">Mentions légales</a><a href="cgv.html">CGV</a><a href="https://g.page/r/CeJzFuRjBVtLECE/review" rel="noopener">Laisser un avis</a><a href="https://laurabojon.fr/">Site réalisé par Laura Bojon</a></span>
    </div>
  </footer>

  <a class="btn btn-gold rdv-mobile" href="index.html#rdv">Prendre rendez-vous</a>

  <script src="js/config.js"></script>
  <script src="js/theme.js"></script>
  <script src="js/haut.js"></script>
  <!-- Cloudflare Web Analytics : statistiques de visite anonymes, sans cookies --><script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "a20d8a75c0714e14886eba06712e6e13"}'></script>
  <script src="js/metricool.js" data-metricool="ab249adc2948999db12c3845dbc5190e"></script>
</body>
</html>
`;
}

const ORGA = { "@type": "Organization", name: "FreyAge", url: SITE, logo: { "@type": "ImageObject", url: SITE + "assets/logo.png" } };

for (const a of ARTICLES) {
  const fichier = a.slug + ".html";
  const corps = a.sections.map(([h, html]) => `        <h2>${h.replace(" :", "&nbsp;:")}</h2>\n        ${html}`).join("\n\n");
  const mots = texte(a.intro + " " + a.sections.map(s => s[0] + " " + s[1]).join(" ")).split(" ").length;
  const minutes = Math.max(2, Math.round(mots / 200));
  const [ctaTitre, ctaTexte, ctaLiens] = a.cta;
  const autres = ARTICLES.filter(x => x !== a);
  const main = `    <article class="wrap page-dediee article">
      <header class="section-head">
        <p class="eyebrow"><svg class="rune-icon"><use href="#rune"/></svg><a href="conseils.html">Conseils</a></p>
        <h1 class="page-title">${a.titre.replace(" :", "&nbsp;:")}</h1>
        <p class="article-meta"><time datetime="${a.date || DATE}">${dateFr(a.date || DATE)}</time>${a.modifie ? ` · mis à jour le <time datetime="${a.modifie}">${dateFr(a.modifie)}</time>` : ""} · ${minutes}&nbsp;min de lecture</p>
        <p class="section-note">${a.intro}</p>
      </header>
${a.image ? "\n        " + fig(a.image, true) + "\n" : ""}
${corps}

      <aside class="article-cta">
        <h2>${ctaTitre}</h2>
        <p>${ctaTexte}</p>
        <p class="page-actions">${ctaLiens.map(([h, t], i) => `<a${i === 0 ? ' class="btn"' : ""} href="${h}">${t}</a>`).join("")}</p>
      </aside>

      <nav class="article-suite" aria-label="À lire aussi">
        <h2>À lire aussi</h2>
        <ul>
${autres.map(x => `          <li><a href="${x.slug}.html">${x.titre}</a></li>`).join("\n")}
        </ul>
      </nav>
    </article>`;
  const jsonld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: a.titre, description: a.description, datePublished: a.date || DATE, dateModified: a.modifie || a.date || DATE, inLanguage: "fr-FR", mainEntityOfPage: SITE + fichier, url: SITE + fichier, image: SITE + (a.image || LOGO).src, author: ORGA, publisher: ORGA };
  fs.writeFileSync(path.join(R, fichier), page({ fichier, title: a.title, description: a.description, ogType: "article", jsonld, courant: null, main, image: a.image }));
  console.log(fichier, "·", mots, "mots ·", minutes, "min");
}

// Page d'accueil de la rubrique
{
  const fichier = "conseils.html";
  const title = "Conseils maquillage, soins et ongles | FreyAge, près de Bordeaux";
  const description = "Les conseils de FreyAge : poser ses press-on, maquillage cosplay, fond de teint pour peau noire ou métisse, mariée orientale, préparer sa peau avant le mariage, paupières tombantes.";
  const main = `    <div class="wrap page-dediee">
      <header class="section-head">
        <p class="eyebrow"><svg class="rune-icon"><use href="#rune"/></svg>Conseils</p>
        <h1 class="page-title">Conseils maquillage, soins et ongles</h1>
        <p class="section-note">Mes conseils de maquillage, de soin et d'ongles, pour votre quotidien comme pour les grands jours.</p>
      </header>

      <ul class="articles">
${ARTICLES.map(a => `        <li class="article-carte">
          <h2><a href="${a.slug}.html">${a.titre.replace(" :", "&nbsp;:")}</a></h2>
          <p>${a.resume.replace(/ :/g, "&nbsp;:").replace(/jour J/g, "jour&nbsp;J")}</p>
          <a class="lire" href="${a.slug}.html" aria-hidden="true" tabindex="-1">Lire l'article</a>
        </li>`).join("\n")}
      </ul>
    </div>`;
  const jsonld = { "@context": "https://schema.org", "@type": "Blog", name: "Conseils FreyAge", url: SITE + fichier, inLanguage: "fr-FR", publisher: ORGA, blogPost: ARTICLES.map(a => ({ "@type": "BlogPosting", headline: a.titre, url: SITE + a.slug + ".html", datePublished: a.date || DATE })) };
  fs.writeFileSync(path.join(R, fichier), page({ fichier, title, description, ogType: "website", jsonld, courant: "conseils.html", main }));
  console.log(fichier);
}
