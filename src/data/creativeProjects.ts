// Structure d'un projet créatif affiché dans la grille et les pages détail.
// Cette interface indique à TypeScript les informations obligatoires.
export interface ProjectItem {
  slug: string;
  title: string;
  // Affiche la pastille NEW sur la vignette de la card.
  isNew?: boolean;
  tags: ProjectTag[];
  subtitle: string;
  description: string;
  detailTitle: string;
  detailText: string;
  client?: string;
  role?: string;
  year?: string;
  accent: string;
  // Récit court affiché sous l'introduction : ce qu'il fallait résoudre, qui a fait quoi, l'idée et ce que ça a donné.
  story?: { problem: string; role: string; idea: string; result: string };
  // Nombre de visuels placés avant le récit (1 par défaut), ou 'chapters' pour le placer sous les chapitres.
  storyAfter?: number | 'chapters';
  // Image utilisée uniquement comme vignette sur la page d'accueil.
  cover?: string;
  // Image montrée quand la fiche est partagée (1200 × 630), sinon la vignette.
  shareImage?: { src: string; alt: string };
  // Vignette verticale, pour la carte qui occupe deux lignes en tête de la page CRÉA.
  coverTall?: string;
  // Site en ligne, affiché par un bouton en fin de fiche.
  siteUrl?: string;
  // Slug de la fiche DEV du même projet : relie les deux fiches dans les deux sens et affiche « CRÉA + DEV » sur les cartes.
  devSlug?: string;
  // "gallery" affiche la mosaïque. "video" affiche directement YouTube/Vimeo.
  mediaType?: 'gallery' | 'video';
  video?: ProjectVideo;
  videos?: ProjectVideo[];
  media: ProjectMedia[];
  // Chapitres titrés affichés sous l'introduction ; leurs visuels doivent aussi figurer dans media.
  chapters?: ProjectChapter[];
}

export interface ProjectChapter {
  title: string;
  groups: ProjectGroup[];
  // Chaque groupe est replié derrière sa couverture, en bandeau.
  folded?: boolean;
}

export interface ProjectGroup {
  title?: string;
  // Une ligne sous le titre du bandeau.
  note?: string;
  // Visuel montré quand le groupe est replié (le premier sinon).
  cover?: ProjectMedia;
  // Un groupe contient des parties, titrées ou non. Chaque ligne aligne ses visuels à la même hauteur.
  parts: { title?: string; rows: ProjectMedia[][] }[];
  // Affiche à la fin du groupe les liens vers le site et la fiche DEV.
  links?: boolean;
}

export interface ProjectVideo {
  url: string;
  title: string;
  poster?: string;
  provider?: 'youtube' | 'vimeo';
  aspectRatio?: string;
}

export interface ProjectTag {
  id: string;
  label: string;
}

export interface ProjectMedia {
  alt: string;
  src?: string;
  href?: string;
  background?: string;
  fit?: 'cover' | 'contain';
  layout?: 'portrait' | 'landscape' | 'square' | 'wide' | 'large' | 'hero' | 'three-columns';
  position?: string;
  // Format d'origine du visuel, utilisé par la grille VÉNÈR pour ne rien rogner.
  format?: 'ecran' | 'illustration' | 'affiche' | 'bd' | 'story' | 'newsletter' | 'mobile' | 'ecran-haut' | 'telephone';
  title?: string;
  text?: string;
}

// Noms de fichiers construisant dynamiquement la galerie Illustrations.
const illustrationFiles = [
  '01-Vignerons.jpg',
  '02-saucisson.jpg',
  '03-Portrait-Sinan.png',
  '04-TOY-Pist_eau_let.png',
  '05-TOY-Bomb_a_eau.png',
  '06-Portrait-friends.png',
  '07-Forest-Voiture.png',
  '08-page-09.png',
  '09-page-10.png',
  '10-page-11.png',
  '11-page-14.png',
  '12-page-16.png',
  '13-page-18.png',
  '14-page-21.png',
  '15-page-22.png',
  '16-DrMilou3.png',
  '17-DrMilou5.png',
  '18-DrMilou-Main-chien.png',
  '19-Veto.png',
  '20-AXA-Rentree_ZEN_2.gif',
  '21-Bourget-01.jpg',
  '21-ET.png',
  '22-Palais_des_congres.jpg',
  '23-D19.png',
  '24-COFFEE.png',
  '24-Vernet-Illu1.jpg',
  '25-FRITES.png',
  '26-Mister_moustache.png',
  '27-smartpool.png',
  '28-Netflix.png',
  '29-Opera.png',
  '30-Manga-Girl.jpg',
  '31-Tintin-Lotus.png',
  '32-Tintin-Lune.png',
  '33-Tintin-Tibet.png',
  '35-WC.jpg',
  '36-Ampoule.png',
  '37-Autonomy.png',
  '38-blind-vador.jpg',
  '39-Boue.png',
  '40-Brainman1.png',
  '41-Breakfast.png',
  '42-City_explorer.png',
  '43-City-Master.png',
  '44-illu-cityscoot.png',
  '45-Jean_RIP.png',
  '46-NON-AA.png',
  '47-NON-B.jpg',
  '48-Pirate.png',
];

// Noms de fichiers construisant dynamiquement la galerie Autonomy.
const autonomyFiles = [
  '01-Autonomy.jpg',
  '02-Autonomy-metro.jpg',
  '03-Web_AG_O4A2333.jpg',
  '04-Autonomy-tshirt.jpg',
  '05-Web_AG_O4A2612.jpg',
  '06-Web_AG_O4A2435.jpg',
  '07-Autonomy-salon.jpg',
  '07-Web_AG_O4A2278.jpg',
  '08-AUTONOMY_MG_8050.jpg',
  '09-Web_AG_O4A9201.jpg',
  '10-Autonomy-signa-bache_quartier.jpg',
  '11-autonomy_HOMEPAGE.jpg',
  '12-autonomy_ANIMATIONS.jpg',
  '13-AUTONOMY-Newsletter-7.jpg',
  '14-AUTONOMY-BOX.jpg',
  '15-Autonomy-1.jpg',
];

// Génère les noms homogènes des seize logos de la galerie dédiée.
const logoFiles = Array.from({ length: 16 }, (_, index) =>
  `${String(index + 1).padStart(2, '0')}Logo.png`
);

// Call of Light : trois bandeaux repliés, un par direction. Celle du samouraï, retenue, vient en premier.
const callOfLight = (file: string, alt: string): ProjectMedia => ({ src: `/projets/call-of-light/${file}`, alt: `Call of Light — ${alt}` });

const callOfLightChapters: ProjectChapter[] = [
  {
    title: 'Trois directions artistiques',
    folded: true,
    groups: [
      { title: 'Direction artistique n° 1', note: 'La piste retenue, déclinée en campagne et en site de lancement', cover: callOfLight('bande-da3.webp', ''), links: true, parts: [
        { title: 'Visuels d’ambiance', rows: [
          [callOfLight('page-27.jpg', 'logo de la direction artistique n° 1, en métal incandescent'), callOfLight('page-28.jpg', 'Amaterasu de dos face à un torii en flammes dans la forêt')],
          [callOfLight('page-29.jpg', 'pitch de l’histoire sous un torii vert, dans la forêt de bambous'), callOfLight('page-31.jpg', 'monogramme COL tranché sous un torii')],
          [callOfLight('page-39.jpg', 'Amaterasu face à un monstre, entre les cerisiers et le mont Fuji, sous le soleil éclipsé'), callOfLight('page-40.jpg', 'Usaretama, le double maléfique, dans la brume')],
          [callOfLight('salon.webp', 'Amaterasu, Usaretama et les monstres du jeu serrés sur un canapé, manettes en main, entre les cartons de pizza')],
        ] },
        { title: 'Gameplay : explorer et s’équiper', rows: [
          [callOfLight('jeu-village.webp', 'exploration du village : un coffre ouvert déborde de pièces d’or'), callOfLight('jeu-marais.webp', 'exploration du marais : de pierre en pierre vers une orbe qui rend 250 points de vie')],
          [callOfLight('jeu-bambous.webp', 'exploration de la forêt de bambous : un pouvoir spécial flotte sous un torii'), callOfLight('jeu-marchand.webp', 'achat d’objets chez le marchand ambulant, au bord des rizières, sous l’éclipse : potion, élixir, talisman et gemmes')],
          [callOfLight('jeu-neige.webp', 'exploration du sanctuaire enneigé : une orbe d’or brille dans un coffre, sous l’œil d’un cerf, d’un loup et d’un corbeau'), callOfLight('jeu-riziere.webp', 'exploration des rizières sous la pluie : une potion déposée sur un autel rend 50 points de vie')],
          [callOfLight('jeu-pont.webp', 'traversée du pont suspendu qui s’effondre au-dessus du torrent, sous l’éclipse : 24 secondes, quatre ennemis et une lame de feu qui inflige 178 points de dégâts'), callOfLight('jeu-sanctuaire.webp', 'exploration d’un sanctuaire secret derrière une cascade : cinq coffres ouverts, 500 pièces d’or, 150 points de vie, 100 points de magie, un parchemin violet et un grand coffre de lumière au pied d’une statue dorée')],
          [callOfLight('jeu-equipement.webp', 'écran d’équipement : le katana de lumière, ses attributs magiques et les potions'), callOfLight('jeu-equipement-arc.webp', 'écran d’équipement : l’arc de sang, ses attributs magiques et les potions')],
        ] },
        { title: 'Gameplay : combattre', rows: [
          [callOfLight('jeu-chaine.webp', 'combat au marais : la chaîne céleste frappe deux crabes et un scorpion d’un seul geste'), callOfLight('jeu-panda.webp', 'combat dans les bambous : l’étoile de jade frappe le panda, 320 points de dégâts')],
          [callOfLight('jeu-fleches.webp', 'combat sur les toits : les flèches de sang touchent deux corbeaux et une chauve-souris'), callOfLight('jeu-rapides.webp', 'combat dans les rapides : debout sur un radeau de bambou, Amaterasu tranche un poisson d’un arc de feu, devant l’Anguille des torrents')],
          [callOfLight('jeu-cerf.webp', 'combat dans les ruines enneigées, sous l’éclipse : un long trait de lumière blanche frappe le Cerf de l’ombre, 960 points de dégâts'), callOfLight('jeu-abime.webp', 'combat dans la grotte : une volée de flèches de sang s’abat sur la Chauve-souris de l’abîme et ses petits, 720 points de dégâts')],
          [callOfLight('jeu-cercle-solaire.webp', 'combat final : le cercle solaire d’Amaterasu atteint Usaretama, 530 points de dégâts')],
          [callOfLight('page-36.jpg', 'planche des équipements, armes, orbes et personnages'), callOfLight('planche-da3.webp', 'planche de la direction n° 1, « Lumière du samouraï » : univers, palette et écrans de jeu')],
          [callOfLight('personnages-1.webp', 'personnages : cerf, loup, ibis, scorpion, crapaud, lapin, mante et corbeau'), callOfLight('personnages-2.webp', 'personnages : sanglier, chauve-souris, crabe, araignée, épineux, panda, Amaterasu et Usaretama')],
        ] },
        { title: 'Visuels campagne de pub', rows: [
          [callOfLight('campagne-lancement.webp', 'visuel de lancement du jeu : Amaterasu, sabre en feu, devant un torii embrasé sous l’éclipse, avec le logo'), callOfLight('campagne-panda.webp', 'post de lancement : « Le panda est menacé. L’obscurité, en voie d’extinction. » Amaterasu lance l’étoile de jade sur un panda géant')],
          [callOfLight('campagne-abribus.webp', 'abribus Decaux coupé en deux par la lame, à Paris'), callOfLight('campagne-edition.webp', 'édition boîte : disque, jaquette et mode d’emploi tranchés')],
          [callOfLight('campagne-affiche.webp', 'affiche : « Allumez votre PC. Éteignez les ténèbres. »'), callOfLight('campagne-instagram.webp', 'post Instagram de lancement : la lame tranche le téléphone et l’image d’un seul geste'), { ...callOfLight('campagne-newsletter.webp', 'newsletter de lancement coupée en deux, avec six scènes du jeu : deux explorations, le panda, le scorpion et deux attaques spéciales'), format: 'newsletter' }],
          [{ ...callOfLight('site-affiche.webp', 'aperçu du site de lancement : Amaterasu devant l’arche en feu, sous le soleil éclipsé, avec le logo et « Allumez votre PC. Tranchez l’obscurité. »'), href: 'https://calloflight.arnaudpiette.com/' }],
        ] },
      ] },
      { title: 'Direction artistique n° 2', note: 'Hikari et ses orbes élémentaires', cover: callOfLight('page-04.jpg', ''), parts: [{ rows: [
        [callOfLight('page-01.jpg', 'logo manuscrit en lumière dans un ciel étoilé'), callOfLight('page-02.jpg', 'pitch de l’histoire de Hikari')],
        [callOfLight('page-03.jpg', 'Hikari porte une sphère de lumière dans la forêt'), callOfLight('page-04.jpg', 'Hikari attaque avec une sphère d’eau')],
        [callOfLight('page-05.jpg', 'le double obscur de Hikari'), callOfLight('page-06.jpg', 'pouvoirs de lumière, d’eau et de feu')],
        [callOfLight('page-07.jpg', 'pouvoirs de foudre, de nature et d’ombre'), callOfLight('da1-menu.webp', 'écran des pouvoirs : l’orbe d’orage, ses améliorations et l’inventaire')],
        [callOfLight('da1-ruines.webp', 'exploration des ruines inondées : un coffre de gemmes et de pièces d’or'), callOfLight('da1-foret.webp', 'exploration de la forêt mystérieuse : une potion et un pouvoir de lumière sur un autel')],
        [callOfLight('da1-orage.webp', 'combat : l’orbe d’orage foudroie trois monstres dans l’eau'), callOfLight('da1-fusion.webp', 'combat : l’orbe de feu dans une friche industrielle')],
        [callOfLight('da1-vortex.webp', 'boss : le Seigneur du Vortex au-dessus d’une arène violette'), callOfLight('planche-da1.webp', 'planche de la direction n° 2, « Orbes élémentaires » : univers, palette et écrans de jeu')],
        [callOfLight('page-09.jpg', 'planche des personnages, pouvoirs et décors'), callOfLight('page-10.jpg', 'planche du double obscur et de ses objets')],
        [callOfLight('page-11.jpg', 'Hikari de dos face au monstre des nuages'), callOfLight('page-12.jpg', 'duel entre Hikari et son double'), callOfLight('page-13.jpg', 'monogramme COL en feu')],
      ] }] },
      { title: 'Direction artistique n° 3', note: 'Usagi dans les îles flottantes', cover: callOfLight('page-16.jpg', ''), parts: [{ rows: [
        [callOfLight('page-14.jpg', 'logo doré de la direction artistique n° 3'), callOfLight('page-15.jpg', 'pitch de l’histoire d’Usagi')],
        [callOfLight('page-16.jpg', 'Usagi et son diamant de lumière dans les îles flottantes'), callOfLight('page-17.jpg', 'le double d’Usagi au diamant rouge')],
        [callOfLight('page-18.jpg', 'vue d’ensemble des îles flottantes'), callOfLight('da2-menu.webp', 'écran d’équipement : le sceptre solaire, les potions et les joyaux')],
        [callOfLight('da2-cascades.webp', 'exploration des cascades célestes : un coffre de joyaux sur le chemin'), callOfLight('da2-sables.webp', 'exploration de l’île des sables : potions et cristal qui rend 50 points de vie')],
        [callOfLight('page-20.jpg', 'l’île de la fusion'), callOfLight('page-21.jpg', 'l’île de Cryogène')],
        [callOfLight('da2-fusion.webp', 'combat sur l’île de la fusion : trois golems de lave'), callOfLight('da2-cryogene.webp', 'combat sur l’île de Cryogène : le sceptre de glace contre trois bêtes de cristal')],
        [callOfLight('da2-gardien.webp', 'boss : le Gardien des racines, plante carnivore géante'), callOfLight('planche-da2.webp', 'planche de la direction n° 3, « Îles flottantes » : univers, palette et écrans de jeu')],
        [callOfLight('page-23.jpg', 'planche des îles, personnages, armes et cristaux'), callOfLight('page-26.jpg', 'logo complet et monogramme COL')],
      ] }] },
    ],
  },
];

// Liste ordonnée des projets utilisés par la grille CRÉA et les routes dynamiques.
// Pour ajouter un projet, duplique un bloc complet entre { et }.
// Le slug doit être unique, sans espace ni accent.
export const fallbackProjects: ProjectItem[] = [
  {
    // Adresse de la page : /projets/venere/
    slug: 'venere',
    title: 'VÉNÈR.',
    isNew: true,
    tags: [{ id: 'last-work', label: 'Last work' }, { id: 'da', label: 'DA' }, { id: 'brand-id', label: 'Brand ID' }, { id: 'illustration', label: 'Illustration' }, { id: 'digital', label: 'Digital' }],
    subtitle: 'Identité, illustrations et UI d’un média',
    description: 'VÉNÈR. est un média satirique et sourcé sur la santé des femmes. La direction artistique reprend les codes de la presse satirique : encre noire, aplats rouge, jaune et rose, ratures au feutre et papier déchiré. Elle se décline sur le site, la BD, le lancement Instagram et les newsletters.',
    detailTitle: 'On nous a dit de nous calmer. On a lancé un média.',
    detailText: 'Direction artistique, identité visuelle et interface du média VÉNÈR. : site, illustrations, bande dessinée, kit de lancement Instagram et newsletters.',
    year: '2026',
    accent: 'linear-gradient(135deg, #0d0d0d 0%, #2a0a0a 55%, #ee2a24 100%)',
    story: {
      problem: 'Endométriose, TDA/H : des sujets que l’on prend encore trop souvent à la légère. Il fallait donner envie de lire de longs dossiers de santé, sans ton médical ni leçon, mais avec de vrais coups de gueule.',
      role: 'Directeur artistique, copywriter, chef éditorial, UX/UI designer et développeur. Du premier titre à la dernière ligne de code.',
      idea: 'Traiter la santé des femmes comme la presse satirique traite l’actualité : du noir, du rouge, des ratures et des titres qui claquent. L’humour attire, les sources font foi.',
      result: 'Deux numéros en ligne, 20 sources citées. L’article sur l’endométriose et le design ont reçu de très bons retours.',
    },
    cover: '/projets/venere/cover.jpg',
    coverTall: '/projets/venere/cover-verticale.jpg',
    siteUrl: 'https://vener-magazine.fr',
    devSlug: 'venere',
    // Chaque média garde ses vraies proportions grâce à son format (grille dédiée dans ProjectMosaic).
    media: [
      { src: '/projets/venere/site-accueil.webp', format: 'ecran', alt: "Page d’accueil du média VÉNÈR. : logo noir au point rouge et portrait à l’encre d’une femme tatouée de ronces" },
      { src: '/projets/venere/illu-une.webp', format: 'illustration', alt: "Illustration de la page d’accueil : portrait à l’encre d’une femme aux cheveux bouclés, bouche rouge et ronces sur la poitrine" },
      { src: '/projets/venere/illu-uterus-enrage.webp', format: 'illustration', alt: "Illustration du N°1 : une femme ouvre sa veste rose sur un utérus enragé, entourée d’éclairs" },
      { src: '/projets/venere/illu-antenne.webp', format: 'illustration', alt: "Illustration du N°2 : une femme coiffée d’une antenne parabolique capte toutes les sollicitations à la fois" },
      { src: '/projets/venere/site-endometriose.webp', format: 'ecran', alt: "Ouverture du N°1 Endométriose et adénomyose : « Ça me tord, ça me brûle, ça me couche »" },
      { src: '/projets/venere/site-tdah.webp', format: 'ecran', alt: "Ouverture du N°2 TDA/H chez les femmes : « Dans la lune ? Mon cul. Son cerveau crame »" },
      { src: '/projets/venere/insta-lancement.webp', format: 'affiche', alt: "Post Instagram de lancement : « On nous a dit de nous calmer. On a lancé un média »" },
      { src: '/projets/venere/insta-endometriose.webp', format: 'affiche', alt: "Post Instagram du N°1 sur fond rouge : « Le numéro qui fait mal »" },
      { src: '/projets/venere/insta-tdah.webp', format: 'affiche', alt: "Post Instagram du N°2 sur fond jaune : « Dans la lune ? Mon cul »" },
      { src: '/projets/venere/insta-appel-pma.webp', format: 'affiche', alt: "Post Instagram sur fond violet, appel à témoignages PMA : « On a les chiffres. Il manque vos mots »" },
      { src: '/projets/venere/site-huit-facons.webp', format: 'ecran', alt: "Rubrique du N°1 « Huit façons de dire j’ai mal », avec une illustration par douleur" },
      { src: '/projets/venere/site-colocataire.webp', format: 'ecran', alt: "Rubrique du N°1 sur la colocataire insupportable : Lou et un utérus à la terrasse d'un café" },
      { src: '/projets/venere/site-calendrier.webp', format: 'ecran', alt: "Calendrier animé du N°1 : un calendrier interactif des jours de douleur" },
      { src: '/projets/venere/illu-solidarite.webp', format: 'illustration', alt: "Illustration : cinq femmes portent à bout de bras un utérus pris dans des barbelés" },
      { src: '/projets/venere/illu-megaphone.webp', format: 'illustration', alt: "Illustration : une femme au bandeau rose crie dans un mégaphone d’où sortent des ronces" },
      { src: '/projets/venere/illu-montagnes-russes.webp', format: 'illustration', alt: "Illustration : une femme dans un wagon de montagnes russes, le cerveau en feu" },
      { src: '/projets/venere/insta-colocataire.webp', format: 'affiche', alt: "Post Instagram sur fond rose : « Une coloc qu’on n’a pas choisie »" },
      { src: '/projets/venere/insta-errance.webp', format: 'affiche', alt: "Post Instagram sur fond noir consacré à l’errance diagnostique : « Tout, sauf un diagnostic »" },
      { src: '/projets/venere/insta-sourire.webp', format: 'affiche', alt: "Post Instagram sur fond rouge : « Sourire ne veut pas dire aller bien »" },
      { src: '/projets/venere/insta-combat.webp', format: 'affiche', alt: "Post Instagram sur fond noir : une boxeuse face à un utérus, « C’est moi qui décide »" },
      { src: '/projets/venere/bd-lou-concert.webp', format: 'bd', alt: "BD Les aventures de Lou en six cases : concert annulé, soirée à deux maintenue" },
      { src: '/projets/venere/bd-lou-les-cles.webp', format: 'bd', alt: "BD Les aventures de Lou en six cases : la recherche des clés et des lunettes" },
      { src: '/projets/venere/bd-et-si-c-etait-elle.webp', format: 'bd', alt: "BD du N°1 en six cases : « Et si c’était elle ? »" },
      { src: '/projets/venere/site-errance.webp', format: 'ecran', alt: "Rubrique du N°1 sur l’errance médicale, avec une illustration de l’errance médicale" },
      { src: '/projets/venere/site-hormones.webp', format: 'ecran', alt: "Rubrique du N°2 « Les hormones aussi », avec les montagnes russes illustrées" },
      { src: '/projets/venere/story-calmer.webp', format: 'story', alt: "Story Instagram de lancement : « On nous a dit de nous calmer. Raté »" },
      // Fichier source tronqué (illisible) : à réactiver avec le bon export, puis repasser .format-story à 3 colonnes.
      // { src: '/projets/venere/story-lancement.webp', format: 'story', alt: "Story Instagram de lancement : logo VÉNÈR. et portrait de la page d’accueil" },
      { src: '/projets/venere/story-question.webp', format: 'story', alt: "Story Instagram : « Qu’est-ce qui te rend vénère ? »" },
      { src: '/projets/venere/story-appel-pma.webp', format: 'story', alt: "Story Instagram de l’appel à témoignages PMA : « Il manque vos mots »" },
      { src: '/projets/venere/site-temoigner.webp', format: 'ecran', alt: "Page d’appel à témoignages du site pour le futur numéro sur la PMA" },
      { src: '/projets/venere/site-dernier-numero.webp', format: 'ecran', alt: "Accueil du site : bloc « Le dernier numéro » consacré au N°2" },
      { src: '/projets/venere/newsletter-confirmation.webp', format: 'newsletter', alt: "Newsletter de confirmation d’inscription : « Encore un clic »" },
      { src: '/projets/venere/newsletter-bienvenue.webp', format: 'newsletter', alt: "Newsletter de bienvenue : présentation du média et numéros déjà parus" },
      { src: '/projets/venere/newsletter-tdah.webp', format: 'newsletter', alt: "Newsletter du N°2 TDA/H : « Dans la lune ? Mon cul. Son cerveau crame »" },
      { src: '/projets/venere/mobile-accueil.webp', format: 'mobile', alt: "Page d’accueil de VÉNÈR. sur téléphone" },
      { src: '/projets/venere/mobile-endometriose.webp', format: 'mobile', alt: "Ouverture du N°1 Endométriose sur téléphone" },
      { src: '/projets/venere/mobile-tdah.webp', format: 'mobile', alt: "Ouverture du N°2 TDA/H sur téléphone" },
      { src: '/projets/venere/mobile-temoigner.webp', format: 'mobile', alt: "Page d’appel à témoignages PMA sur téléphone" },
    ],
  },

  {
    // Adresse de la page : /projets/studio-atlas/
    slug: 'call-of-light',
    title: 'Call of Light',
    shareImage: { src: '/projets/call-of-light/partage-affiche.jpg', alt: 'Affiche de Call of Light : Amaterasu, sabre en feu, devant un torii embrasé sous l’éclipse' },
    // Plusieurs tags peuvent être ajoutés dans ce tableau.
    tags: [{ id: 'last-work', label: 'Last work' }, { id: 'da', label: 'DA' }, { id: 'brand-id', label: 'Brand ID' }],
    subtitle: 'Identité visuelle et univers graphique',
    description: 'Trois directions artistiques pour le jeu vidéo « Call of Light ». La première, celle du samouraï, est devenue une campagne et un site de lancement.',
    // Texte général de présentation du projet.
    detailTitle: 'Nouveau jeu vidéo',
    detailText: "Création d'un nouveau jeu vidéo, Call of Light. Sur la base d'un scénario commun, j'ai développé trois univers graphiques distincts, puis décliné le premier, celui du samouraï, en campagne et en site de lancement.",
    accent: 'linear-gradient(135deg, #10172d 0%, #29375f 58%, #d97706 100%)',
    story: {
      problem: 'Un jeu vidéo à inventer de zéro : une histoire, un nom, un monde. Et une question ouverte : quel visage lui donner ?',
      role: 'Directeur artistique et directeur de création. J’ai conçu le storytelling et trouvé le nom. Outils : Photoshop et ChatGPT.',
      idea: 'Dans un monde où toute lumière a disparu, un héros part affronter l’ombre. Une seule histoire, racontée dans trois directions créatives très différentes. Dans celle du samouraï, le pire ennemi d’Amaterasu porte son nom à l’envers : Usaretama.',
      result: 'Trois univers complets pour le même jeu, avec leurs logos, leurs personnages et leurs décors. Et pour le samouraï, une campagne où tout est tranché en deux et un site de lancement.',
    },
    storyAfter: 'chapters',
    cover: '/projets/call-of-light/cover-trois-heros.jpg',
    siteUrl: 'https://calloflight.arnaudpiette.com/',
    devSlug: 'call-of-light',
    media: callOfLightChapters.flatMap((chapter) => chapter.groups.flatMap((group) => group.parts.flatMap((part) => part.rows.flat()))),
    chapters: callOfLightChapters,
  },
  {
    slug: 'drmilou-app',
    title: 'DrMilou App',
    isNew: false,
    tags: [
      { id: 'last-work', label: 'Last work' },
      { id: 'digital', label: 'Digital' },
      { id: 'da', label: 'DA' },
    ],
    subtitle: 'Application mobile',
    description: 'Conception de l’univers graphique et des interfaces de l’application mobile DrMilou.',
    detailTitle: 'L’expérience vétérinaire accessible depuis son mobile',
    detailText: 'Une application pensée pour faciliter le parcours des propriétaires d’animaux, avec une interface claire, rassurante et fidèle à l’identité de DrMilou.',
    accent: 'linear-gradient(135deg, #9ecfe3 0%, #bce2f1 58%, #d8f0f8 100%)',
    story: {
      problem: 'Une question sur son animal, un rendez-vous à prendre, un dossier médical à retrouver : tout devait tenir dans une seule application, simple même quand on s’inquiète.',
      role: 'UX et UI designer. Outils : Figma et Illustrator.',
      idea: 'Mettre en premier les deux gestes utiles : chatter avec un vétérinaire ou prendre rendez-vous à domicile. Des couleurs franches et des illustrations pour rassurer.',
      result: 'Les écrans de l’application, de l’accueil à la messagerie, et les visuels qui la présentent sur Google Play.',
    },
    cover: '/projets/DrMilou%20App/Cover-DrMilou-app.gif',
    media: [
      { src: '/projets/DrMilou%20App/01-Dr%20Milou%20App%20Icon%20-%201200px.png', alt: 'Icône de l’application mobile DrMilou', layout: 'square' },
      { src: '/projets/DrMilou%20App/02-Dr%20Milou-Visu%2001-APP.png', alt: 'Présentation de l’application mobile DrMilou', layout: 'wide' },
      { src: '/projets/DrMilou%20App/Google-screen%201.png', alt: 'Écran de l’application DrMilou — vue 1', layout: 'portrait', fit: 'contain' },
      { src: '/projets/DrMilou%20App/Google-screen%202.png', alt: 'Écran de l’application DrMilou — vue 2', layout: 'portrait', fit: 'contain' },
      { src: '/projets/DrMilou%20App/Google-screen%203.png', alt: 'Écran de l’application DrMilou — vue 3', layout: 'portrait', fit: 'contain' },
      { src: '/projets/DrMilou%20App/Google-screen%204.png', alt: 'Écran de l’application DrMilou — vue 4', layout: 'portrait', fit: 'contain' },
      { src: '/projets/DrMilou%20App/Google-screen%205.png', alt: 'Écran de l’application DrMilou — vue 5', layout: 'portrait', fit: 'contain' },
    ],
  },
  {
    // Adresse de la page : /projets/mon-vieux-grimoire/
    slug: 'mon-vieux-grimoire',
    title: 'Mon Vieux Grimoire',
    tags: [{ id: 'last-work', label: 'Last work' }, { id: 'da', label: 'DA' }, { id: 'brand-id', label: 'Brand ID' }, { id: 'digital', label: 'Digital' }],
    subtitle: 'Identité, interface et motion d’un carnet de lecture',
    description: 'Mon Vieux Grimoire est un carnet de lecture en ligne. À l’arrivée, des pages imprimées se tournent sous une lumière de fenêtre et la dernière devient le site. Le reste suit cette idée : fond crème, encre noire, un vert citron qui surligne comme un feutre, des rayons de livres par genre qui défilent, des couvertures qui s’ouvrent et des titres composés en lettres dépareillées.',
    detailTitle: 'Un livre s’ouvre, et sa page de droite est à soi.',
    detailText: 'Direction artistique, identité, interface et animation de Mon Vieux Grimoire, carnet de lecture en ligne.',
    year: '2026',
    accent: 'linear-gradient(135deg, #111111 0%, #2c2c27 68%, #74820a 100%)',
    cover: '/projets/mon-vieux-grimoire/cover.webp',
    siteUrl: 'https://arnaudpiette.github.io/Dev-Web-livres/',
    devSlug: 'dev-web-livres',
    media: [
      { src: '/projets/dev/mon-vieux-grimoire/accueil.webp', format: 'ecran', alt: 'Page d’accueil de Mon Vieux Grimoire : logo aux trois livres vert citron et noir, signature « Lisez. Vibrez. Rêvez. Partagez. »' },
      { src: '/projets/dev/mon-vieux-grimoire/ouverture-page-tournee.webp', format: 'ecran', alt: 'Animation d’ouverture : la première feuille se soulève et découvre un texte imprimé' },
      { src: '/projets/dev/mon-vieux-grimoire/ouverture-pages.webp', format: 'ecran', alt: 'Animation d’ouverture : une page de Candide se tourne sous une lumière de fenêtre' },
      { src: '/projets/dev/mon-vieux-grimoire/ouverture-logo.webp', format: 'ecran', alt: 'Fin de l’ouverture : la dernière page se retire et laisse voir le logo' },
      { src: '/projets/dev/mon-vieux-grimoire/catalogue.webp', format: 'ecran', alt: 'Catalogue rangé en rayons, avec recherche et filtres, à commencer par les ajouts récents' },
      { src: '/projets/dev/mon-vieux-grimoire/rayons.webp', format: 'ecran', alt: 'Rayons Manga et Ado : chaque genre a sa ligne de livres, qui défile sur le côté' },
      { src: '/projets/dev/mon-vieux-grimoire/grimoire.webp', format: 'ecran', alt: 'Mon grimoire, étagère des livres lus : des lettres de toutes les typographies jaillissent du livre survolé' },
      { src: '/projets/dev/mon-vieux-grimoire/livre-couverture.webp', format: 'ecran', alt: 'Un livre quitte sa place sur l’étagère et vient au centre de l’écran' },
      { src: '/projets/dev/mon-vieux-grimoire/livre-ouvert.webp', format: 'ecran', alt: 'Livre ouvert : le titre à gauche, la page personnelle à droite avec état, note, date et texte' },
      { src: '/projets/dev/mon-vieux-grimoire/ajouter.webp', format: 'ecran', alt: 'Page d’ajout : le titre « Germinal » se compose en lettres dépareillées pendant la recherche, cinq livres trouvés' },
      { src: '/projets/dev/mon-vieux-grimoire/pied-de-page.webp', format: 'ecran', alt: 'Pied de page noir : « Le carnet de vos lectures. Vos textes restent à vous. »' },
      { src: '/projets/dev/mon-vieux-grimoire/mobile-ouverture.webp', format: 'mobile', alt: 'Animation d’ouverture sur téléphone' },
      { src: '/projets/dev/mon-vieux-grimoire/mobile-accueil.webp', format: 'mobile', alt: 'Page d’accueil sur téléphone' },
      { src: '/projets/dev/mon-vieux-grimoire/mobile-rayons.webp', format: 'mobile', alt: 'Rayons Manga et Ado sur téléphone' },
      { src: '/projets/dev/mon-vieux-grimoire/mobile-livre.webp', format: 'mobile', alt: 'Livre ouvert et page personnelle sur téléphone' },
    ],
  },
  {
    slug: 'noon',
    title: 'Noon',
    tags: [{ id: 'last-work', label: 'Last work' }, { id: 'da', label: 'DA' }, { id: 'brand-id', label: 'Brand ID' }, { id: 'digital', label: 'Digital' }],
    subtitle: 'Identité, interface et motion d’un assistant IA',
    description: 'Noon est l’assistant personnel IA que je conçois et dessine pour macOS. Tout part de la voix : un orbe de particules porte le logo et s’anime. L’interface existe en deux ambiances, claire le jour, bleu nuit et vert le soir.',
    detailTitle: 'Un assistant, deux ambiances : jour et nuit.',
    detailText: 'Direction artistique, identité, interface et animation de l’orbe vocal de Noon, assistant personnel IA pour macOS.',
    accent: 'linear-gradient(135deg, #020329 0%, #1a1c5c 62%, #5c8f0c 100%)',
    cover: '/projets/noon/cover.webp',
    devSlug: 'noon',
    media: [
      { src: '/projets/dev/noon/voix-jour-nuit.webp', format: 'ecran', alt: 'Page Voix de Noon : l’orbe de particules et le logo, moitié en mode jour, moitié en mode nuit' },
      { src: '/projets/dev/noon/voix-jour.webp', format: 'ecran', alt: 'Page Voix de Noon en mode jour : orbe de particules sur fond blanc' },
      { src: '/projets/dev/noon/voix-nuit.webp', format: 'ecran', alt: 'Page Voix de Noon en mode nuit : logo vert lumineux sur fond bleu nuit' },
      { src: '/projets/dev/noon/control-center-jour.webp', format: 'ecran', alt: 'Control Center de Noon en mode jour : vue d’ensemble' },
      { src: '/projets/dev/noon/control-center-nuit.webp', format: 'ecran', alt: 'Control Center de Noon en mode nuit : vue d’ensemble' },
      { src: '/projets/dev/noon/mode-dev.webp', format: 'ecran', alt: 'Mode DEV de Noon : conversation et terminal côte à côte' },
      { src: '/projets/dev/noon/control-center-local.webp', format: 'ecran', alt: 'Control Center de Noon : grille des capacités locales et en ligne' },
    ],
  },
  {
    slug: 'la-cartonancienne',
    title: 'La Cartonancienne',
    tags: [{ id: 'last-work', label: 'Last work' }, { id: 'da', label: 'DA' }, { id: 'digital', label: 'Digital' }],
    subtitle: 'Identité web et design d’un site d’artiste',
    description: 'Le site de Séverine Piette, illustratrice, céramiste et tarologue, pensé comme un cabinet de curiosités : grands titres en Bodoni, encre bleue sur papier, et beaucoup de blanc pour laisser la place à ses dessins et à ses céramiques.',
    detailTitle: 'Tout commence par un signe.',
    detailText: 'Direction artistique et webdesign du site de l’artiste Séverine Piette : accueil, galeries, tarot, ateliers et réservation.',
    client: 'Séverine Piette',
    accent: 'linear-gradient(135deg, #0f2740 0%, #1b3f63 60%, #b08a55 100%)',
    cover: '/projets/la-cartonancienne/cover.webp',
    siteUrl: 'https://www.lacartonancienne.com',
    devSlug: 'la-cartonancienne',
    media: [
      { src: '/projets/dev/la-cartonancienne/cover.webp', format: 'ecran', alt: 'Accueil du site : « Tout commence par un signe » au-dessus d’un œuf en céramique peint d’un phénix bleu' },
      { src: '/projets/la-cartonancienne/cabinet-de-curiosites.webp', format: 'ecran', alt: 'Rubrique « Cabinet de curiosités » : carte de vœux à la plume, crabe à l’eau-forte et dessin au fusain' },
      { src: '/projets/la-cartonancienne/bonjour.webp', format: 'ecran', alt: 'Page de présentation « Qui suis-je ? », avec un dessin de l’artiste' },
      { src: '/projets/dev/la-cartonancienne/tarot.webp', format: 'ecran', alt: 'Page « Le Bon Tarot », avec une gravure d’ange bleue' },
      { src: '/projets/dev/la-cartonancienne/ateliers.webp', format: 'ecran', alt: 'Page « Ateliers », avec une gravure de cristaux bleue' },
      { src: '/projets/la-cartonancienne/ceramiques.webp', format: 'ecran-haut', position: 'left center', alt: 'Galerie des céramiques : œuf au phénix, assiettes au crabe et plateau au poulpe' },
      { src: '/projets/dev/la-cartonancienne/mobile-accueil.webp', format: 'telephone', alt: 'Accueil du site sur téléphone' },
      { src: '/projets/dev/la-cartonancienne/mobile-reservation.webp', format: 'telephone', alt: 'Réservation d’un tirage en quatre étapes sur téléphone' },
      { src: '/projets/la-cartonancienne/illustrations.webp', format: 'ecran', alt: 'Galerie des illustrations : moulin à vent, scène ronde à la vache et dessin rouge et bleu' },
      { src: '/projets/la-cartonancienne/ceramique-ouverture.webp', format: 'ecran', alt: 'Ouverture de la page « Céramique », avec la signature dessinée de l’artiste' },
    ],
  },
  {
    slug: 'lavie',
    title: 'LaVIE',
    isNew: false,
    tags: [{ id: 'brand-id', label: 'Brand ID' }, { id: 'da', label: 'DA' }],
    subtitle: 'Photographies et visuels',
    description: "Création d'une série de visuel pour la marque LaVIE en collaboration avec Rynarts Production",
    detailTitle: 'Nouvelle campagne photographique',
    detailText: 'Clarifier la marque et son positionnement avec une identité visuelle forte et des visuels impactants pour les réseaux sociaux.',
    accent: 'linear-gradient(135deg, #6f4b08 0%, #a86f0b 55%, #d4a70d 100%)',
    cover: '/projets/lavie/cover.jpg',
    media: Array.from({ length: 16 }, (_, index) => {
      const page = String(index + 1).padStart(2, '0');
      return {
        src: `/projets/lavie/page-${page}.jpg`,
        alt: `Campagne LaVIE — visuel ${index + 1}`,
      };
    }),
  },
  {
    slug: 'cet-55-ans',
    title: 'CET 55ans',
    tags: [{ id: 'da', label: 'DA' }, { id: 'illustration', label: 'Illustration' }, { id: 'print', label: 'Print' }],
    subtitle: 'Identité anniversaire',
    description: 'Création d’une identité visuelle et d’un magazine hors-série pour célébrer les 55 ans du CET.',
    detailTitle: 'Une identité conçue pour célébrer 55 ans d’histoire',
    detailText: 'Une direction artistique anniversaire déployée sur une édition spéciale, des visuels digitaux et une série d’illustrations.',
    accent: 'linear-gradient(135deg, #173f8f 0%, #315db0 58%, #c94f54 82%, #c49b43 100%)',
    cover: '/projets/cet55/cover.jpg',
    media: Array.from({ length: 22 }, (_, index) => {
      const pageNumber = index + 1;
      const page = String(pageNumber).padStart(2, '0');
      const extension = [3, 5, 6].includes(pageNumber) ? 'jpg' : 'png';
      return {
        src: `/projets/cet55/page-${page}.${extension}`,
        alt: `CET 55 ans — visuel ${pageNumber}`,
        fit: pageNumber >= 9 ? 'contain' as const : 'cover' as const,
      };
    }),
  },
  {
    // PROJET VIDÉO VIMEO
    // La vidéo reste hébergée chez Vimeo et est pilotée avec son API officielle.
    // Le caractère # reste dans le titre, mais pas dans l'adresse de la page.
    slug: 'dunk-ton-cv',
    title: '#DunkTonCV',
    isNew: false,
    tags: [
      { id: 'video', label: 'Vidéo' },
      { id: 'dc', label: 'DC' },
      { id: 'da', label: 'DA' },
      { id: 'digital', label: 'Digital' },
    ],
    subtitle: 'DECATHLON - Campagne RH',
    description: 'Comment aider un nouveau magasin à recruter des salariés dans son environnement local pour le dynamiser ?',
    detailTitle: '',
    detailText: 'Présentation du projet, de sa direction artistique et de sa réalisation.',
    role: 'Direction artistique | Directeur de création | Graphiste',
    accent: 'linear-gradient(135deg, #244a75 0%, #5687bd 58%, #aebdce 100%)',
    story: {
      problem: 'Un nouveau Decathlon ouvre à Paris. Il faut recruter vite, et des gens du quartier.',
      role: 'Conception, direction de création et direction artistique.',
      idea: 'Oublier l’annonce classique et parler sport : un panier de basket, et une façon de postuler qui se passe de lettre de motivation. On dunke son CV.',
      result: 'Bronze aux Top/Com Grands Prix 2018. La campagne est à découvrir en vidéo.',
    },
    cover: '/projets/projet-video-vimeo/cover-decathlon-dunk.jpg',
    mediaType: 'video',
    video: {
      url: 'https://vimeo.com/254131750?fl=pl&fe=sh',
      title: 'DECATHLON RH',
      provider: 'vimeo',
      aspectRatio: '16 / 9',
    },
    // Ajoute éventuellement ici des images complémentaires sous la vidéo.
    media: [],
  },
  {
    // PROJET COSTERMANS
    slug: 'costermans',
    title: 'Costermans',
    isNew: false,
    tags: [
      { id: 'publicite', label: 'Publicité' },
      { id: 'dc', label: 'DC' },
      { id: 'da', label: 'DA' },
      { id: 'print', label: 'Print' },
    ],
    subtitle: 'Campagne print',
    description: 'Création d’un visuel pour Art Interiors by Costermans.',
    detailTitle: 'Art Interiors',
    detailText: 'Direction de création et déclinaison graphique de la campagne Costermans.',
    role: 'Direction de création | Direction artistique',
    accent: 'linear-gradient(135deg, #241b69 0%, #49399e 58%, #968dd0 100%)',
    cover: '/projets/projet-video-vimeo/cover-Costermans.jpg',
    media: [
      {
        src: '/projets/Costermans/Costermans-dbl.jpg',
        alt: 'Campagne publicitaire Costermans',
        layout: 'hero',
      },
    ],
  },
  {
    slug: 'loterie',
    title: 'Loterie',
    isNew: false,
    tags: [
      { id: 'da', label: 'DA' },
      { id: 'print', label: 'Print' },
    ],
    subtitle: 'Campagne print',
    description: 'Création d’une campagne print pour la Loterie autour de la prévention de l’assuétude.',
    detailTitle: 'Campagne de sensibilisation',
    detailText: 'Direction artistique et conception graphique de la campagne.',
    role: 'Direction artistique',
    accent: 'linear-gradient(135deg, #5f5142 0%, #8b765c 58%, #b49c78 100%)',
    cover: '/projets/Loterie/Cover-assuetude.jpg',
    media: [
      {
        src: '/projets/Loterie/assuetude-print.jpg',
        alt: 'Campagne print Loterie — assuétude',
        layout: 'hero',
      },
    ],
  },
  {
    slug: 'harley',
    title: 'Harley',
    isNew: false,
    tags: [
      { id: 'da', label: 'DA' },
      { id: 'print', label: 'Print' },
    ],
    subtitle: 'Campagne print',
    description: 'Création d’une campagne print pour Harley.',
    detailTitle: 'Harley en mouvement',
    detailText: 'Direction artistique et conception graphique de la campagne.',
    role: 'Direction artistique',
    accent: 'linear-gradient(135deg, #1d1d1d 0%, #484848 58%, #8b6a45 100%)',
    story: {
      problem: 'À Anvers, un concessionnaire Harley-Davidson déménage sur la rive gauche. Un changement d’adresse n’a rien d’excitant, sauf si on en fait une histoire.',
      role: 'Conception et direction artistique de la campagne print.',
      idea: 'L’esprit de l’Ouest change de rive, et les aigles le suivent. Au bord de l’Escaut, une vieille dame ne nourrit plus les pigeons, mais des aigles.',
      result: 'Une image qui annonce le déménagement d’un seul coup d’œil, sans montrer une seule moto.',
    },
    cover: '/projets/Harley/Cover-Harley.jpg',
    media: [
      {
        src: '/projets/Harley/harley-move.jpg',
        alt: 'Campagne print Harley',
        layout: 'hero',
      },
    ],
  },
  {
    slug: 'messieurs',
    title: 'Messieurs',
    isNew: false,
    tags: [
      { id: 'da', label: 'DA' },
      { id: 'digital', label: 'Digital' },
    ],
    subtitle: 'Site web WordPress',
    description: 'Direction artistique et design du site web WordPress de Messieurs.',
    detailTitle: 'Une présence digitale sur mesure',
    detailText: 'Conception de l’expérience, de l’interface et de l’univers graphique du site.',
    role: 'Direction artistique | Web design',
    accent: 'linear-gradient(135deg, #252525 0%, #4f4f4f 58%, #8b8b8b 100%)',
    cover: '/projets/Messieurs/cover-Messieur.png',
    media: [
      {
        src: '/projets/Messieurs/Messieurs-homepage.jpg',
        href: 'https://www.agencemessieurs.com/',
        alt: 'Design du site WordPress Messieurs',
        layout: 'hero',
        position: 'top',
      },
    ],
  },
  {
    slug: 'decathlon-ppc',
    title: 'Decathlon PPC',
    isNew: false,
    tags: [
      { id: 'video', label: 'Vidéo' },
      { id: 'dc', label: 'DC' },
      { id: 'da', label: 'DA' },
      { id: 'publicite', label: 'Publicité' },
    ],
    subtitle: 'Campagne publicitaire',
    description: 'Conception et réalisation d’un projet vidéo pour Decathlon PPC.',
    detailTitle: '',
    detailText: 'Direction de création et direction artistique du projet Decathlon PPC.',
    role: 'Direction de création | Direction artistique',
    accent: 'linear-gradient(135deg, #0064c8 0%, #1687e8 55%, #65b9f4 100%)',
    cover: '/projets/Decathlon%20PPC/Cover-PPC.jpg',
    mediaType: 'video',
    video: {
      url: 'https://vimeo.com/108124257?fl=pl&fe=sh',
      title: 'Decathlon PPC',
      provider: 'vimeo',
      aspectRatio: '16 / 9',
    },
    media: [],
  },
  {
    slug: 'decathlon-19-secondes-chrono',
    title: 'Decathlon 19 sec. chrono',
    isNew: false,
    tags: [
      { id: 'dc', label: 'DC' },
      { id: 'da', label: 'DA' },
      { id: 'digital', label: 'Digital' },
    ],
    subtitle: 'Campagne de recrutement',
    description: "Recrutement rapide et original de nouveaux collaborateurs.",
    detailTitle: 'Postuler en 19 secondes',
    detailText: 'Direction de création et direction artistique de l’expérience digitale Decathlon.',
    role: 'Direction de création | Direction artistique',
    accent: 'linear-gradient(135deg, #0064c8 0%, #1687e8 55%, #65b9f4 100%)',
    cover: '/projets/Decathlon%2019/cover-D19.png',
    media: [
      { src: '/projets/Decathlon%2019/01-D19-1.jpg', alt: 'Decathlon 19 secondes chrono — présentation', layout: 'large' },
      { src: '/projets/Decathlon%2019/02-D19-chrono-home.jpg', alt: 'Decathlon 19 secondes chrono — accueil', layout: 'wide' },
      { src: '/projets/Decathlon%2019/03-Decathlon-RH-Paris19_chrono.jpg', alt: 'Decathlon 19 secondes chrono — jeu chrono', layout: 'wide' },
      { src: '/projets/Decathlon%2019/04-Decathlon-RH-Paris19_bravo.jpg', alt: 'Decathlon 19 secondes chrono — écran bravo', layout: 'wide' },
      { src: '/projets/Decathlon%2019/05-Decathlon-RH-Paris19_perdu.jpg', alt: 'Decathlon 19 secondes chrono — écran perdu', layout: 'wide' },
      { src: '/projets/Decathlon%2019/06-Decathlon-RH-Paris19_Postes.jpg', alt: 'Decathlon 19 secondes chrono — présentation des postes', layout: 'large' },
      { src: '/projets/Decathlon%2019/07-Decathlon-RH-Paris19_PQnousRejoindre.jpg', alt: 'Decathlon 19 secondes chrono — pourquoi nous rejoindre', layout: 'wide' },
      { src: '/projets/Decathlon%2019/08-Decathlon-RH-Univers_Graphique.png', alt: 'Decathlon 19 secondes chrono — univers graphique', layout: 'portrait' },
    ],
  },
  {
    // SECOND PROJET VIDÉO VIMEO
    slug: 'wheeliz-fauteuil',
    title: 'Wheeliz',
    isNew: false,
    tags: [
      { id: 'video', label: 'Vidéo' },
      { id: 'dc', label: 'DC' },
      { id: 'da', label: 'DA' },
      { id: 'digital', label: 'Digital' },
    ],
    subtitle: 'La voiture-sandwich',
    description: 'Création d’une vidéo de communication pour Wheeliz.',
    detailTitle: '',
    detailText: 'Présentation de la direction artistique et de la réalisation du projet vidéo Wheeliz.',
    role: 'Direction artistique | Directeur de création | Graphiste',
    accent: 'linear-gradient(135deg, #1d2929 0%, #405957 58%, #7c8f84 100%)',
    cover: '/projets/projet-video-vimeo/cover-Wheeliz-fauteuil.jpg',
    mediaType: 'video',
    video: {
      url: 'https://vimeo.com/254101554?fl=pl&fe=sh',
      title: 'Wheeliz',
      provider: 'vimeo',
      aspectRatio: '16 / 9',
    },
    media: [],
  },
    {
    slug: 'ibm',
    title: 'IBM',
    isNew: false,
    tags: [
      { id: 'da', label: 'DA' },
      { id: 'illustration', label: 'Illustrations' },
      { id: 'video', label: 'Vidéo' },
      { id: 'brand-id', label: 'Brand ID' },
    ],
    subtitle: 'Direction artistique, illustration et vidéo',
    description: 'Création d’un univers de marque animé pour IBM.',
    detailTitle: 'Une identité en mouvement',
    detailText: 'Direction artistique, illustrations et contenus vidéo développés pour IBM.',
    accent: 'linear-gradient(135deg, #061f80 0%, #0f62fe 55%, #78a9ff 100%)',
    cover: '/projets/IBM/Cover-IBM-01.jpg',
    mediaType: 'video',
    videos: [
      {
        url: 'https://youtu.be/eD09BHfgl_g?si=mavyLKDehIDQU4KI',
        title: 'IBM — vidéo 1',
        provider: 'youtube',
        aspectRatio: '16 / 9',
      },
      {
        url: 'https://youtu.be/HCfGFmw_xmE?si=G8Roch6HeafySUgK',
        title: 'IBM — vidéo 2',
        provider: 'youtube',
        aspectRatio: '16 / 9',
      },
      {
        url: 'https://youtu.be/6TfBvZ1EhW8?si=fqPJ_0zaD8f9k6KQ',
        title: 'IBM — vidéo 3',
        provider: 'youtube',
        aspectRatio: '16 / 9',
      },
    ],
    media: [
      {
        src: '/projets/IBM/IBM-01.gif',
        alt: 'Animation IBM',
        layout: 'hero',
      },
    ],
  },
  {
    // PROJET TROISIEME LIEU
    slug: 'wheeliz-video',
    title: 'Système D',
    isNew: false,
    tags: [
      { id: 'video', label: 'Vidéo' },
      { id: 'dc', label: 'DC' },
      { id: 'da', label: 'DA' },
      { id: 'digital', label: 'Digital' },
    ],
    subtitle: 'Campagne vidéo',
    description: 'Trois films qui mettent en scène de façon décalée, l’ingéniosité dont certains font preuve pour se déplacer sans voiture aménagée…  Avec Wheeliz, tout serait tellement plus simple !',
    detailTitle: '',
    detailText: 'Présentation de la direction artistique et de la réalisation du projet vidéo Wheeliz.',
    role: 'Direction artistique | Directeur de création | Graphiste',
    accent: 'linear-gradient(135deg, #705033 0%, #a97345 58%, #168397 100%)',
    story: {
      problem: 'Se déplacer en fauteuil sans voiture aménagée demande beaucoup d’ingéniosité. Comment en parler sans apitoyer ?',
      role: 'Conception, direction de création et direction artistique pour Wheeliz.',
      idea: 'En rire. Montrer ces systèmes D de façon décalée, jusqu’à l’évidence : avec Wheeliz, tout serait tellement plus simple.',
      result: 'Une série de trois films.',
    },
    cover: '/projets/projet-video-vimeo/cover-Wheeliz-video.jpg',
    mediaType: 'video',
    video: {
      url: 'https://youtu.be/LNapG8E5GN8?si=z78iwI1ilNccknyG',
      title: 'Système D',
      provider: 'youtube',
      aspectRatio: '16 / 9',
    },
    media: [],
  },
 
  {
    // PROJET VIDÉO YOUTUBE

    slug: 'troisieme-lieu',
    title: 'Troisième Lieu',
    isNew: false,
    tags: [{ id: 'da', label: 'DA' }, { id: 'brand-id', label: 'Brand ID' }, { id: 'digital', label: 'Digital' }],
    subtitle: 'Identité visuelle & site web',
    description: 'Création de l’identité visuelle de Troisième Lieu et de son déploiement sur les supports digitaux.',
    detailTitle: 'Une identité chaleureuse, pensée comme un lieu de rencontre',
    detailText: 'Logo, palette colorée, typographies, illustrations et principes de mise en page composent un univers cohérent, décliné sur le site web et les présentations.',
    accent: 'linear-gradient(135deg, #f36f4b 0%, #ef9366 48%, #f6c84a 100%)',
    cover: '/projets/ToisiemeLieu/Cover-TroisiemeLieu.jpg',
    media: [
      { src: '/projets/ToisiemeLieu/01-LOGO.png', alt: 'Logo de Troisième Lieu', layout: 'large' },
      { src: '/projets/ToisiemeLieu/02-COULEUR.png', alt: 'Palette de couleurs de Troisième Lieu', layout: 'large' },
      { src: '/projets/ToisiemeLieu/03-TYPO.png', alt: 'Univers typographique de Troisième Lieu', layout: 'wide' },
      { src: '/projets/ToisiemeLieu/04-ILLUS.png', alt: 'Illustrations de Troisième Lieu', layout: 'wide' },
      { src: '/projets/ToisiemeLieu/05-TroisiemeLieu-Website.jpg', alt: 'Maquette du site web de Troisième Lieu', layout: 'portrait', fit: 'contain' },
      { src: '/projets/ToisiemeLieu/06-PPT1.png', alt: 'Présentation Troisième Lieu — page 1', layout: 'landscape' },
      { src: '/projets/ToisiemeLieu/07-PPT2.png', alt: 'Présentation Troisième Lieu — page 2', layout: 'landscape' },
      { src: '/projets/ToisiemeLieu/08-PPT3.png', alt: 'Présentation Troisième Lieu — page 3', layout: 'landscape' },
      { src: '/projets/ToisiemeLieu/09-PPT4.png', alt: 'Présentation Troisième Lieu — page 4', layout: 'landscape' },
    ],
  },
  {
    slug: 'ardeche-a-paris',
    title: 'L’Ardèche à Paris',
    isNew: false,
    tags: [
      { id: 'digital', label: 'Digital' },
      { id: 'illustration', label: 'Illustration' },
    ],
    subtitle: 'Site web & univers graphique',
    description: 'Création d’un univers digital chaleureux pour faire découvrir les produits ardéchois à Paris.',
    detailTitle: 'Faire voyager l’Ardèche jusqu’à Paris',
    detailText: 'Une expérience visuelle colorée qui valorise les produits, leurs origines et le savoir-faire ardéchois à travers une navigation simple et généreuse.',
    accent: 'linear-gradient(135deg, #f05a3f 0%, #f4a340 52%, #f4cf54 100%)',
    cover: '/projets/Ardeche%20Paris/Cover-Illus.png',
    media: [
      { src: '/projets/Ardeche%20Paris/01-homepagemosaique.jpg', alt: 'Page d’accueil du site L’Ardèche à Paris', layout: 'large' },
      { src: '/projets/Ardeche%20Paris/02-page-produits.jpg', alt: 'Page produits du site L’Ardèche à Paris', layout: 'portrait', fit: 'contain' },
    ],
  },
  {
    slug: 'illustrations',
    title: 'Illustrations',
    tags: [{ id: 'illustration', label: 'Illustration' }, { id: 'da', label: 'DA' }],
    subtitle: 'Sélection d’illustrations',
    description: 'Une collection de personnages, scènes et univers illustrés réalisés pour différents projets et clients.',
    detailTitle: 'Des univers graphiques aux styles multiples',
    detailText: 'Illustrations éditoriales, publicitaires et digitales : une sélection de créations qui explore différentes techniques, palettes et narrations.',
    accent: 'linear-gradient(135deg, #d94b38 0%, #ef8a42 52%, #f5ce5c 100%)',
    cover: '/projets/illustrations/cover-saucisson.jpg',
    media: illustrationFiles.map((filename, index) => ({
      src: encodeURI(`/projets/illustrations/${filename}`),
      alt: `Illustration — visuel ${index + 1}`,
    })),
  },
  {
    slug: 'logos',
    title: 'Logos',
    tags: [
      { id: 'da', label: 'DA' },
      { id: 'brand-id', label: 'Brand ID' },
      { id: 'logo', label: 'Logo' },
    ],
    subtitle: 'Sélection d’identités visuelles',
    description: 'Une sélection de logos et de signes graphiques conçus pour différents projets et univers de marque.',
    detailTitle: 'Identités visuelles',
    detailText: 'Une collection de créations de logos et de systèmes graphiques.',
    accent: 'linear-gradient(135deg, #ececec 0%, #d4d4d4 55%, #b7b7b7 100%)',
    cover: '/projets/Logos/Cover-logo.png',
    media: logoFiles.map((filename, index) => ({
      src: `/projets/Logos/${filename}`,
      alt: `Logo — création ${index + 1}`,
      layout: 'square',
    })),
  },
  {
    slug: 'autonomy',
    title: 'Autonomy',
    tags: [
      { id: 'dc', label: 'DC' },
      { id: 'da', label: 'DA' },
      { id: 'brand-id', label: 'Brand ID' },
      { id: 'video', label: 'Vidéos' },
    ],
    subtitle: 'Identité de marque du festival Autonomy',
    description: 'Création de l’identité visuelle et des supports de communication d’Autonomy.',
    detailTitle: 'Une identité de marque en mouvement',
    detailText: 'Direction de création, direction artistique, identité visuelle et contenus vidéo pour Autonomy.',
    accent: 'linear-gradient(135deg, #0000FF 0%, #535353 58%, #8c8c8c 100%)',
    cover: '/projets/Autonomy/cover-Autonomy.jpg',
    mediaType: 'video',
    video: {
      url: 'https://vimeo.com/302733417?fl=pl&fe=sh',
      title: 'Autonomy',
      provider: 'vimeo',
      aspectRatio: '16 / 9',
    },
    media: autonomyFiles.map((filename, index) => ({
      src: encodeURI(`/projets/Autonomy/${filename}`),
      alt: `Autonomy — visuel ${index + 1}`,
    })),
  },
];

// BOUTONS DE FILTRE AFFICHÉS SUR LA PAGE D'ACCUEIL
// L'id doit correspondre à l'id utilisé dans les tags des projets.
export const filters = [
  { id: 'all', label: 'Tous' },
  { id: 'last-work', label: 'Last work' },
  { id: 'dc', label: 'DC' },
  { id: 'da', label: 'DA' },
  { id: 'brand-id', label: 'Brand ID' },
  { id: 'publicite', label: 'Publicité' },
  { id: 'digital', label: 'Digital' },
  { id: 'illustration', label: 'Illustration' },
  { id: 'logo', label: 'Logo' },
  { id: 'print', label: 'Print' },
  { id: 'video', label: 'Vidéo' },
];

// Projets mis en avant sur la page CRÉA, dans l'ordre d'affichage ; le premier occupe deux lignes. Les autres s'affichent dessous.
export const featuredSlugs = ['venere', 'call-of-light', 'drmilou-app', 'dunk-ton-cv', 'wheeliz-video'];
