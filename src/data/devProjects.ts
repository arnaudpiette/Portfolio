export interface DevProjectImage {
  src: string;
    mobileSrc?: string;
  alt: string;
  type?: 'cover' | 'desktop' | 'mobile' | 'architecture' | 'document' | 'screenshot';
}

// Décrit les données nécessaires à l'affichage d'une carte projet DEV.
export interface DevProject {
  // Identifiant stable utilisé pour générer la route interne de la fiche projet.
  slug: string;
  name: string;
  description: string;
  // URL GitHub optionnelle, affichée seulement lorsqu'un dépôt fiable existe.
  url?: string;
  stack: string[];
  filters: string[];
  // Visuel de synthèse utilisé par la carte de la page DEV.
  cover?: DevProjectImage;
  // Visuel de carte distinct lorsque la fiche conserve un visuel de synthèse différent.
  cardCover?: DevProjectImage;
  // Image montrée quand la fiche est partagée (1200 × 630), sinon le visuel de synthèse.
  shareImage?: { src: string; alt: string };
  // Visuels éditoriaux complémentaires réservés à la fiche projet.
  gallery?: DevProjectImage[];
  // Champs éditoriaux optionnels prévus pour les futures études de cas.
  context?: string;
  objectives?: string[];
  // Libellé de rôle affiché au-dessus de l'introduction de la fiche.
  projectType?: string;
  // Projet du parcours OpenClassrooms : affiche la mention sur la carte et sur la fiche.
  openClassrooms?: boolean;
  // Livrables documentaires d'un projet de cadrage ou de gestion de projet.
  deliverables?: string[];
  // Éléments de pilotage du projet, distincts de l'implémentation technique.
  projectManagement?: string[];
  // Outils utilisés pour organiser et suivre un projet.
  managementTools?: string[];
  // Technologies définies comme architecture proposée, sans les présenter comme réalisées.
  proposedStack?: string[];
  // Liste optionnelle des composants qui structurent l'interface du projet.
  architecture?: string[];
  // Étapes optionnelles utilisées pour représenter le cheminement d'une architecture technique.
  architectureFlow?: string[];
  // Explication synthétique associée au cheminement de l'architecture.
  architectureDescription?: string;
  // Titre optionnel pour préciser qu'une architecture est proposée et non réalisée.
  architectureTitle?: string;
  skills?: string[];
  features?: string[];
  // Constats issus d'un audit initial lorsque le projet est une optimisation existante.
  audit?: string[];
  // Optimisations de chargement et de ressources effectivement documentées pour le projet.
  performance?: string[];
  // Optimisations SEO techniques effectivement documentées pour le projet.
  seo?: string[];
  // Améliorations d'accessibilité effectivement documentées pour le projet.
  accessibility?: string[];
  // Exemples de spécifications décrivant une fonctionnalité prévue.
  specifications?: Array<{ title: string; description: string }>;
  // Ressources de veille utilisées pour confirmer des choix ou anticiper la maintenance.
  technologyWatch?: string[];
  // Sections éditoriales supplémentaires, avec un statut explicite lorsque nécessaire.
  sections?: Array<{ title: string; description?: string; items?: string[]; status?: 'current' | 'roadmap' | 'vision' }>;
  challenge?: string;
  solution?: string;
  // Étapes optionnelles qui détaillent une démarche de résolution itérative.
  solutionSteps?: string[];
  // Points de sécurité effectivement prévus ou réalisés dans le projet.
  security?: string[];
  results?: string[];
  improvements?: string[];
  // URL de démonstration optionnelle lorsqu'un projet en possède une.
  demoUrl?: string;
  // Site en production, affiché en fin de fiche, à côté du dépôt GitHub s'il est public.
  siteUrl?: string;
  // Liens vers des documents ou outils externes associés au projet.
  resources?: Array<{ label: string; href: string; download?: boolean }>;
  // Titre SEO spécifique lorsqu'un projet n'est pas une réalisation de développement.
  seoTitle?: string;
  // Étapes versionnées qui doivent être distinguées du périmètre actuellement réalisé.
  roadmap?: Array<{ version: string; title: string; status: 'progress' | 'roadmap' | 'vision'; description: string; items: string[] }>;
  featured?: boolean;
}

// Liste ordonnée des filtres affichés sur la page DEV.
export const devFilters = [
  ['all', 'Tous'],
  ['front-end', 'Front-end'],
  ['back-end', 'Back-end'],
  ['react', 'React'],
  ['javascript', 'Javascript'],
  ['css', 'CSS'],
  ['node', 'Node'],
  ['express', 'Express'],
  ['vite', 'Vite'],
  // Filtre de navigation utile au projet mobile personnel développé en TypeScript.
  ['typescript', 'TypeScript'],
  // Filtre dédié au cadrage, à la planification et aux spécifications Qwenta.
  ['gestion-projet', 'Gestion de projet'],
] as const;

// Liste ordonnée des repositories affichés dans la grille DEV.
export const devProjects = ([
  {
    // Média satirique sur la santé des femmes : site statique, newsletter et administration sur mesure.
    slug: 'venere',
    name: 'VÉNÈR.',
    description: 'Média satirique et sourcé sur la santé des femmes : un site animé sans framework, une newsletter à double confirmation et une administration sur mesure.',
    siteUrl: 'https://vener-magazine.fr',
    stack: ['JavaScript', 'HTML', 'CSS', 'GSAP', 'Node.js', 'Vercel Functions', 'Supabase', 'PostgreSQL', 'Resend'],
    filters: ['front-end', 'back-end', 'javascript', 'css', 'node'],
    featured: true,
    cover: { src: '/projets/dev/venere/accueil.webp', alt: 'Page d’accueil du média VÉNÈR. sur ordinateur', type: 'desktop' },
    cardCover: { src: '/projets/dev/venere/carte.webp', alt: 'Page d’accueil du média VÉNÈR. et son nouveau logotype', type: 'desktop' },
    gallery: [
      { src: '/projets/dev/venere/endometriose.webp', alt: 'Ouverture du N°1 de VÉNÈR., consacré à l’endométriose et à l’adénomyose', type: 'desktop' },
      { src: '/projets/dev/venere/tdah.webp', alt: 'Ouverture du N°2 de VÉNÈR., consacré au TDA/H chez les femmes', type: 'desktop' },
      { src: '/projets/venere/site-dernier-numero.webp', alt: 'Accueil du média VÉNÈR. : dernier numéro', type: 'desktop' },
      { src: '/projets/venere/site-temoigner.webp', alt: 'Formulaire d’appel à témoignages PMA du média VÉNÈR.', type: 'desktop' },
      { src: '/projets/dev/venere/admin-tableau-de-bord.webp', alt: 'Tableau de bord de l’administration VÉNÈR. avec des données fictives de démonstration', type: 'desktop' },
      { src: '/projets/dev/venere/admin-abonnees.webp', alt: 'Liste des abonnées dans l’administration VÉNÈR., avec des adresses fictives', type: 'desktop' },
      { src: '/projets/dev/venere/admin-campagne.webp', alt: 'Éditeur de campagne de l’administration VÉNÈR., avec l’aperçu de l’e-mail', type: 'desktop' },
      { src: '/projets/dev/venere/admin-file-envoi.webp', alt: 'Modèles d’e-mails et file d’envoi dans l’administration VÉNÈR., avec des adresses fictives', type: 'desktop' },
      { src: '/projets/dev/venere/admin-statistiques.webp', alt: 'Statistiques de la newsletter dans l’administration VÉNÈR., avec des données fictives', type: 'desktop' },
      { src: '/projets/dev/venere/admin-mediatheque.webp', alt: 'Médiathèque de l’administration VÉNÈR. avec les illustrations du site', type: 'desktop' },
      { src: '/projets/dev/venere/admin-contenus.webp', alt: 'Page Contenus de l’administration VÉNÈR. : numéros parus et en préparation', type: 'desktop' },
      { src: '/projets/dev/venere/newsletter-confirmation.webp', alt: 'Newsletter de confirmation d’inscription à VÉNÈR. : « Encore un clic »', type: 'document' },
      { src: '/projets/dev/venere/mobile-accueil.webp', alt: 'Page d’accueil de VÉNÈR. sur téléphone', type: 'mobile' },
      { src: '/projets/dev/venere/mobile-admin.webp', alt: 'Tableau de bord de l’administration VÉNÈR. sur téléphone, avec des données fictives', type: 'mobile' },
    ],
    projectType: 'Projet personnel — média en ligne',
    seoTitle: 'VÉNÈR. — Média, newsletter et administration — Arnaud Piette',
    context: 'VÉNÈR. parle de santé des femmes avec l’humour noir de la presse satirique et des sources vérifiables. Deux numéros sont en ligne : l’endométriose et l’adénomyose, puis le TDA/H chez les femmes. Un troisième, sur la PMA, est en préparation et s’appuie sur un appel à témoignages. Derrière les pages, il faut gérer des inscriptions, des envois et des messages qui peuvent contenir des données de santé.',
    objectives: [
      'Publier de longs dossiers illustrés et animés, lisibles sur téléphone comme sur ordinateur.',
      'Garder un site rapide, sans framework ni étape de compilation.',
      'Recueillir les inscriptions avec une preuve de consentement et une double confirmation.',
      'Donner à la rédaction un outil unique pour les abonnées, les campagnes et les messages.',
      'Limiter au strict nécessaire les données personnelles conservées.',
    ],
    architectureFlow: ['Site statique', 'Fonctions Vercel (Paris)', 'Supabase / PostgreSQL', 'Resend'],
    architectureTitle: 'Architecture',
    architectureDescription: 'Le contenu éditorial vit dans Git : des scripts Node régénèrent les menus, la une, les compteurs de sources, les images et les e-mails. Trois fonctions serveur couvrent les formulaires, les liens des e-mails et l’administration. Supabase est la seule source de vérité pour les abonnées et les campagnes ; Resend se charge uniquement de l’envoi.',
    features: [
      'Dossiers animés au défilement : vue éclatée de l’utérus, calendrier de la douleur, labyrinthe de l’errance médicale.',
      'Bande dessinée « Les aventures de Lou », avec transcriptions.',
      'Appel à témoignages avec un formulaire dédié.',
      'Inscription à la newsletter en double confirmation, puis e-mail de bienvenue programmé pour le lendemain.',
      'Formulaire de contact et désinscription depuis le site ou depuis chaque e-mail.',
      'Partage d’un numéro et pages 404 propres à chaque sujet.',
    ],
    sections: [
      {
        title: 'Administration',
        description: 'Une interface sur mesure en JavaScript sans framework, aux couleurs du média, pensée pour une petite rédaction.',
        items: [
          'Tableau de bord : abonnées, confirmations, provenance des inscriptions et état de la file d’envoi.',
          'Abonnées : recherche, filtres, ajout, import et export CSV, avec une preuve de consentement obligatoire pour tout ajout.',
          'Campagnes : modèles, aperçu ordinateur et mobile, essai, envoi ou programmation, puis résultats.',
          'Messages : boîte de réception du formulaire de contact et réponse par e-mail.',
          'Contenus, médiathèque, statistiques, paramètres et journal des opérations.',
          'Les captures de cette page montrent une version de démonstration, avec des données fictives.',
        ],
      },
      {
        title: 'Newsletter',
        description: 'Les e-mails reprennent l’identité du site : bandes de feutre, titre du journal et illustrations.',
        items: [
          'Trois familles d’e-mails : confirmation d’inscription, bienvenue et envoi d’un numéro.',
          'Chaque envoi passe par une file enregistrée en base : si le service d’envoi tombe en panne, rien n’est perdu.',
          'Une campagne exige un essai de sa version exacte et la saisie du nombre de destinataires avant de partir.',
          'Les livraisons, rebonds, plaintes et désinscriptions remontent par un webhook signé.',
          'Les ouvertures ne sont volontairement pas mesurées.',
        ],
      },
      {
        title: 'Tests et qualité',
        items: [
          '93 tests automatisés, tous réussis au 16 décembre 2026.',
          'Ils appellent les vraies fonctions du serveur sur une base PostgreSQL locale, avec un service d’e-mail simulé.',
          'Un mode de démonstration lance le site et l’administration en local, sans toucher à la production.',
          'Des scripts vérifient que les images, les numéros et les e-mails générés sont à jour avant chaque mise en ligne.',
          'Chaque migration de la base ajoutée avec l’administration a son script de retour arrière.',
        ],
      },
    ],
    performance: [
      'Contenu principal affiché entre 0,50 et 0,76 s sur téléphone, sans décalage visuel, lors de l’audit du 14 décembre 2026 (connexion rapide).',
      'Images servies en plusieurs tailles avec srcset, au format WebP.',
      'CSS et JavaScript numérotés par empreinte, gardés un an en cache.',
      'Polices et GSAP hébergés avec le site.',
    ],
    seo: [
      'Données structurées schema.org pour le média et ses articles.',
      'Sitemap avec images, adresses canoniques et aperçus de partage propres à chaque numéro.',
      'Administration et API exclues des moteurs de recherche.',
    ],
    accessibility: [
      'Bouton « Couper les animations » sur chaque dossier et respect du réglage système de réduction des animations.',
      'Focus visible au clavier et textes alternatifs sur les illustrations.',
      'Transcriptions des bandes dessinées.',
    ],
    challenge: 'Concilier un univers graphique très chargé, de longs dossiers animés et des données sensibles, tout en gardant un site léger et un outil simple pour la rédaction.',
    solution: 'Le site reste statique et le contenu versionné dans Git. Toute la partie sensible passe par des fonctions serveur : le navigateur ne lit jamais la base directement. L’administration a été livrée en huit lots successifs.',
    security: [
      'Connexion par Supabase Auth, rôles administratrice et éditrice, double authentification activable.',
      'Droits vérifiés côté serveur à chaque appel ; les clés secrètes ne quittent jamais le serveur.',
      'Tables fermées par Row Level Security et liens des e-mails signés.',
      'Politique de sécurité du contenu (CSP) stricte sur l’administration et limites horaires sur les formulaires.',
      'Purge quotidienne des inscriptions jamais confirmées et des adresses désinscrites arrivées en fin de conservation.',
      'Mesure d’audience sans cookie.',
    ],
    results: [
      'Deux numéros en ligne, illustrés et sourcés : 12 sources pour le premier, 8 pour le second.',
      'Une chaîne complète, de l’inscription à l’envoi d’une campagne, gérée dans une seule administration.',
      'Un appel à témoignages ouvert pour préparer le N°3 sur la PMA.',
    ],
    improvements: [
      'Publier le N°3 sur la PMA, annoncé pour le 3 janvier 2027.',
      'Créer un espace dédié à Lou, avec une adresse par bande dessinée.',
      'Ajouter des tests d’accessibilité automatisés.',
    ],
  },
  {
    // Application personnelle Expo destinée à rendre visibles les économies liées à l'arrêt du tabac.
    slug: 'convertsseur',
    // Nom éditorial de l'application ; le slug et le dépôt historique restent inchangés.
    name: 'Smokonomy',
    description: 'Projet personnel d’Arnaud Piette : application web permettant de visualiser le coût du tabac et les économies potentielles réalisées après l’arrêt.',
    stack: ['TypeScript', 'React Native', 'Expo', 'Expo Router', 'Zustand', 'AsyncStorage', 'Supabase', 'Jest'],
    filters: ['front-end', 'react', 'typescript'],
    featured: true,
    cover: { src: '/projets/dev/smokonomy/cover.webp', alt: 'Écran d’accueil mobile de Smokonomy présentant le calcul du budget cigarettes', type: 'mobile' },
    gallery: [
      { src: '/projets/dev/smokonomy/sos.webp', alt: 'Écran SOS mobile de Smokonomy montrant la valeur récupérée en évitant une cigarette', type: 'mobile' },
      { src: '/projets/dev/smokonomy/calcul-objectifs.webp', alt: 'Écran mobile de Smokonomy proposant un objectif à financer après le calcul du budget cigarettes', type: 'mobile' },
      { src: '/projets/dev/smokonomy/calcul-consommation.webp', alt: 'Écran mobile de Smokonomy permettant de renseigner la consommation et la marque de cigarettes', type: 'mobile' },
      { src: '/projets/dev/smokonomy/explorer.webp', alt: 'Écran Explorer mobile de Smokonomy avec une suggestion de voyage finançable', type: 'mobile' },
      { src: '/projets/dev/smokonomy/dashboard.webp', alt: 'Tableau de bord Explorer mobile de Smokonomy avec une suggestion de voyage', type: 'mobile' },
      { src: '/projets/dev/smokonomy/explorer-detail.webp', alt: 'Détail mobile d’une suggestion de voyage dans Smokonomy', type: 'mobile' },
    ],
    projectType: 'Projet personnel — sensibilisation à l’arrêt du tabac',
    // Titre de fiche spécifique à l’application personnelle Smokonomy.
    seoTitle: 'Smokonomy — Application web — Arnaud Piette',
    context: 'Smokonomy est une application personnelle conçue pour rendre visible le coût financier du tabac. Elle transforme la consommation déclarée en budget, économies potentielles et exemples concrets de projets ou d’achats que cette somme pourrait financer.',
    objectives: [
      'Faire prendre conscience du coût financier du tabac.',
      'Calculer un budget à partir de la consommation, du prix et du format du paquet.',
      'Projeter ce budget dans le temps et le relier à des objectifs concrets.',
      'Permettre de suivre une économie déclarée et la progression d’un objectif.',
      'Conserver un premier résultat localement, y compris sans compte.',
    ],
    architectureFlow: ['Écrans Expo Router', 'Hooks et composants React Native', 'Services de calcul et d’équivalences', 'Stores Zustand', 'AsyncStorage / Supabase'],
    architectureTitle: 'Architecture applicative',
    architectureDescription: 'L’application sépare les écrans Expo Router, les composants React Native, les services de calcul, les données d’équivalences et les stores Zustand. Les données invité sont persistées avec AsyncStorage ; une architecture Supabase existe pour les comptes authentifiés.',
    features: [
      'Saisie de la consommation quotidienne, de la marque, du prix et du format du paquet.',
      'Suggestions de produits de tabac et mode de saisie manuelle.',
      'Calcul du budget quotidien, mensuel et des projections par période.',
      'Suggestions d’achats ou projets, avec possibilité de choisir un objectif.',
      'Suivi quotidien de la consommation et des économies, sans double saisie pour un même objectif et une même date.',
      'Évolution de l’épargne visualisée par un graphique interactif.',
      'Outil SOS financier pour visualiser le bénéfice de ne pas fumer une cigarette.',
    ],
    sections: [
      {
        title: 'Logique métier et projections',
        status: 'current',
        description: 'Le calcul détermine d’abord le nombre de paquets fumés chaque jour, puis le budget quotidien et le budget mensuel sur une base de 30,4375 jours. Chaque projection correspond ensuite au budget mensuel multiplié par la durée sélectionnée.',
        items: ['Paquets par jour = cigarettes consommées par jour ÷ nombre de cigarettes par paquet.', 'Coût quotidien = paquets par jour × prix du paquet ; coût mensuel = coût quotidien × 30,4375.', 'Projection = coût mensuel × multiplicateur de la période.', 'Périodes implémentées : de 1 à 11 mois, puis de 1 à 60 ans.', 'Plan invité gratuit : 1 mois, 2 mois, 3 mois et 1 an.', 'Les périodes au-delà de ces limites sont prévues dans la logique d’accès Premium ; aucune période d’une semaine n’est implémentée dans le code actuel.'],
      },
      {
        title: 'Données et stockage',
        status: 'current',
        description: 'Le profil recueille la consommation quotidienne, la marque, le prix du paquet, le nombre de cigarettes par paquet et la devise. Les calculs, objectifs, favoris et entrées d’épargne sont conservés localement pour le parcours invité.',
        items: ['Zustand et AsyncStorage persistent notamment le profil, la période active, les objectifs et les économies.', 'Supabase est présent comme architecture de synchronisation pour les comptes authentifiés ; la fiche ne le présente pas comme une synchronisation finalisée.'],
      },
      {
        title: 'Objectifs, équivalences et visualisation',
        status: 'current',
        description: 'Le budget est rapproché d’un catalogue d’équivalences : expériences, loisirs, technologie, mobilité, voyages, maison ou projets personnels. L’utilisateur peut choisir un objectif et en suivre la progression.',
        items: ['Le graphique d’évolution affiche les économies manuelles et celles liées aux cigarettes évitées.', 'Le parcours gratuit conserve un historique de sept jours et une sélection limitée de propositions par période.', 'Les projections avancées, l’historique complet et certains usages multi-objectifs sont réservés aux niveaux d’accès définis par l’application.'],
      },
      {
        title: 'Expérience et accessibilité',
        status: 'current',
        description: 'L’interface est conçue avec React Native et adapte la largeur des cartes aux dimensions disponibles. Les actions principales utilisent des libellés d’accessibilité et des rôles de bouton lorsque nécessaires.',
        items: ['Choix rapides pour la consommation quotidienne, recherche de marque et saisie manuelle.', 'Étapes d’onboarding, retours explicites sur les limites d’accès et actions de partage.', 'Le graphique fournit une description accessible de ses données et des libellés pour chaque barre interactive.'],
      },
      {
        title: 'Tests et qualité',
        status: 'current',
        description: 'Le dépôt contient des tests Jest dédiés au calcul budgétaire, aux prix du tabac, aux équivalences, aux objectifs, au suivi quotidien et au stockage invité.',
      },
    ],
    challenge: 'Transformer une dépense quotidienne abstraite en une projection financière compréhensible, motivante et reliée à des objectifs personnels, sans réduire l’expérience à un simple convertisseur de valeurs.',
    solution: 'La solution combine une logique de calcul centralisée, des projections temporelles, un catalogue d’équivalences, des objectifs suivis dans le temps et un parcours local persistant. Les services isolent le calcul, les prévisions et le suivi afin de rendre les règles testables.',
    results: ['L’application permet d’estimer le budget cigarettes, de le projeter dans le temps et de l’associer à des projets concrets.', 'Elle offre un parcours invité persistant avec objectifs, suivi quotidien, graphique d’épargne et mécanisme SOS financier.'],
    improvements: ['Valider les achats réels sur appareils physiques avant toute activation Premium.', 'Finaliser la synchronisation Supabase et la suppression de compte côté serveur.', 'Ajouter les exports image/PDF prévus avant de les exposer.', 'Poursuivre les tests sur appareils, tailles d’écran et parcours d’accessibilité.'],
  },
  {
    // Projet personnel principal : assistant macOS local-first en évolution interne.
    slug: 'noon',
    cover: { src: '/projets/dev/noon/voix-jour-nuit.webp', alt: 'Page Voix de Noon avec l’orbe animé, moitié en mode jour, moitié en mode nuit', type: 'cover' },
    gallery: [
      { src: '/projets/dev/noon/voix-jour.webp', alt: 'Page Voix de Noon en mode jour : orbe de particules et champ de saisie', type: 'desktop' },
      { src: '/projets/dev/noon/voix-nuit.webp', alt: 'Page Voix de Noon en mode nuit : orbe lumineux vert sur fond bleu nuit', type: 'desktop' },
      { src: '/projets/dev/noon/mode-dev.webp', alt: 'Mode DEV de Noon : conversation et terminal intégré avec commandes de vérification', type: 'desktop' },
      { src: '/projets/dev/noon/control-center-jour.webp', alt: 'Noon Control Center : vue d’ensemble de l’état de l’application, du budget API et des intégrations', type: 'desktop' },
      { src: '/projets/dev/noon/control-center-nuit.webp', alt: 'Noon Control Center en mode nuit', type: 'desktop' },
      { src: '/projets/dev/noon/control-center-local.webp', alt: 'Control Center : capacités disponibles localement et capacités nécessitant le réseau', type: 'desktop' },
      { src: '/projets/dev/noon/control-center-sante.webp', alt: 'Control Center : santé de Noon, budgets de latence et de coût mesurés sur le Mac', type: 'desktop' },
    ],
    name: 'Noon',
    description: 'Assistant personnel IA local-first pour macOS : interface vocale avec orbe animé en modes jour et nuit, mémoire privée, Mode DEV, Control Center, connecteurs MCP et orchestration de plusieurs modèles.',
    stack: ['Electron', 'JavaScript', 'Node.js', 'SQLite', 'Model Context Protocol', 'OAuth 2.1 / PKCE', 'OpenAI', 'Anthropic Claude', 'Gemini', 'SafeStorage', 'ESLint', 'node:test', 'Git / GitHub'],
    filters: ['front-end', 'back-end', 'javascript', 'node'],
    featured: true,
    projectType: 'Projet personnel phare — Internal Alpha, roadmap V3',
    seoTitle: 'Noon — Assistant personnel IA local — Arnaud Piette',
    context: 'Noon est un assistant personnel IA local-first que je conçois, dessine et développe seul pour macOS. Il réunit conversation, voix, mémoire privée, projets, développement de code et intégrations dans une seule application, tout en gardant le contrôle sur les données transmises aux fournisseurs d’intelligence artificielle. J’en assure la direction artistique comme le code : identité, interface, motion de l’orbe vocal et architecture.',
    objectives: [
      'Disposer d’un assistant personnel utilisable quotidiennement.',
      'Conserver une mémoire privée locale et la continuité des conversations et projets.',
      'Utiliser la voix et exploiter plusieurs fournisseurs d’IA.',
      'Connecter des services externes de manière contrôlée.',
      'Préparer des actions sans effectuer d’action distante sensible sans validation.',
      'Proposer une expérience cohérente entre chat, mémoire, voix et outils.',
    ],
    architectureFlow: ['Interface Noon', 'Conversation / Voice / Projects', 'Model Router', 'Providers IA', 'Memory / SQLite', 'Integrations', 'macOS'],
    architectureTitle: 'Architecture actuelle',
    architectureDescription: 'L’interface, la logique métier, les données locales et les fournisseurs sont séparés. Noon conserve l’identité, les règles et les permissions ; les providers IA sont des moteurs consultés par le Model Router selon les besoins et les politiques appliquées.',
    sections: [
      {
        title: 'Interface : la voix au centre',
        status: 'current',
        description: 'L’écran d’accueil est la page Voix : un orbe de particules animé autour du logotype Noon, qui réagit à l’écoute et à la parole. L’interface existe en mode jour et en mode nuit, avec une bascule instantanée mémorisée sur le Mac.',
        items: [
          'Orbe dessiné en canvas : particules, constellations et anneaux qui changent d’état selon que Noon écoute, réfléchit ou parle.',
          'Mode jour (noir et gris sur blanc) et mode nuit (vert acide sur bleu nuit), partagés par toutes les fenêtres.',
          'Conversation Live en temps réel avec un budget vocal affiché et plafonné.',
          'Bascule DA / DEV dans la barre d’outils : le même assistant change de rôle, de modèles et de règles.',
        ],
      },
      {
        title: 'Control Center',
        status: 'current',
        description: 'Le Control Center est le tableau de bord de supervision locale de Noon : il montre en un coup d’œil ce qui fonctionne, ce qui attend une validation et ce qui quitte le Mac.',
        items: [
          'Vue d’ensemble : état de Noon, budget API du mois, validations en attente, travaux en arrière-plan, connexions et fiabilité.',
          'Santé de Noon : latence, réussite et coût mesurés sur le Mac, jour par jour, sans rien envoyer à l’extérieur.',
          'Local et hors ligne : chaque capacité indique si elle tourne localement ou si elle a besoin du réseau.',
          'Mémoire, règles permanentes, permissions, confidentialité, extensions, sauvegardes, évaluations et diagnostics réunis au même endroit.',
        ],
      },
      {
        title: 'Mémoire privée',
        status: 'current',
        description: 'Noon conserve une mémoire locale persistante pour retrouver du contexte entre les conversations, maintenir la continuité après redémarrage et permettre la correction ou l’oubli d’informations. Les données privées restent hors du dépôt Git.',
        items: ['Les données locales privées sont distinctes des informations minimisées qui peuvent être envoyées à un fournisseur IA pour produire une réponse.', 'Les contenus privés sont chiffrés dans la base locale ; la clé est protégée par SafeStorage sur macOS.', 'Les mémoires corrigées, oubliées ou marquées local-only ne sont pas injectées dans une requête distante.'],
      },
      {
        title: 'Multi-provider',
        status: 'current',
        description: 'Noon reste l’identité et l’interface unique. Le Model Router peut sélectionner un moteur spécialisé selon la tâche ; le fournisseur ne devient pas l’identité de l’assistant.',
        items: ['Critères pris en compte : complexité, coût, confidentialité, qualité attendue, latence et disponibilité.', 'Les appels et outils de providers restent soumis aux règles de permissions et d’approbation de Noon.'],
      },
      {
        title: 'Voix',
        status: 'current',
        description: 'Noon comprend un wake word local, une entrée vocale, une synthèse vocale et la Conversation Live en temps réel, pilotée depuis la page Voix et son orbe animé.',
        items: ['Cedar est la voix canonique prioritaire tant qu’Arbor n’est pas réellement disponible via l’API ou le provider utilisé par Noon.', 'Arbor reste une préférence future et n’est pas présenté comme opérationnel.', 'Le wake word local reste facultatif et le microphone ne démarre pas silencieusement au lancement.'],
      },
      {
        title: 'Connecteurs MCP',
        status: 'current',
        description: 'Noon est devenu un client du Model Context Protocol, le standard ouvert qu’utilisent Claude et ChatGPT pour se connecter aux services. Au lieu d’écrire une intégration par service, Noon se branche sur les serveurs MCP officiels, avec ses propres règles de sécurité.',
        items: [
          'Catalogue relu dans Noon : Notion, Linear, Resend, Canva, Supabase, GitHub, Vercel, Figma, Adobe (expérimental) et MongoDB.',
          'Connexion OAuth 2.1 avec PKCE et redirection locale ; jetons chiffrés par SafeStorage, jamais envoyés au modèle ni journalisés.',
          'Vercel n’accepte que les clients identifiés : Noon publie son document d’identité de client (CIMD) sur arnaudpiette.com.',
          'MongoDB n’a pas de serveur distant : Noon lance le serveur officiel sur le Mac, en version figée, avec la chaîne de connexion en variable d’environnement.',
          'Figma refuse les clients hors de son catalogue : Noon passe par l’application de bureau et un plugin maison, Noon Bridge.',
          'Chaque outil est en écriture par défaut. Il ne passe en lecture seule que si le serveur le déclare ET que l’utilisateur le valide ; toute écriture exige une approbation exacte, à usage unique.',
          'Les résultats sont traités comme des données non fiables, jamais comme des instructions (protection contre l’injection de prompt).',
        ],
      },
      {
        title: 'Mode DEV',
        status: 'current',
        description: 'Noon sait travailler sur un dépôt de code : lecture du projet, modification de fichiers, puis vérification réelle du résultat avant de déclarer une tâche terminée.',
        items: [
          'Outils de dépôt natifs, relecture du fichier après chaque modification et lancement des tests et du lint.',
          'Goal Mode DEV : objectif découpé en étapes, budget et coûts suivis, approbations dans l’interface.',
          'Claude en premier choix pour le code, OpenAI en repli automatique.',
          'Validation humaine obligatoire avant tout commit ou push.',
        ],
      },
      {
        title: 'Intégrations natives',
        status: 'current',
        description: 'À côté de MCP, Noon conserve des connecteurs natifs Gmail, Google Calendar, Apple Notes et Rappels, avec des permissions explicites et minimales.',
        items: ['Les actions distantes sensibles nécessitent une validation utilisateur liée à l’action précise.'],
      },
      {
        title: 'Projets et proactivité',
        status: 'current',
        description: 'Les projets regroupent des conversations et leur contexte partagé, afin de faire de Noon un espace de travail plutôt qu’une simple succession de chats. Le moteur de brief quotidien structure journée, lendemain, agenda, rappels, notes, priorités et créneaux libres.',
        items: ['Une conversation peut être organisée dans un projet pour partager son contexte avec les sujets liés.', 'La proactivité peut proposer ou préparer ; les actions sensibles restent soumises à validation.', 'La livraison réelle du brief à heure fixe et après veille reste une validation à finaliser.'],
      },
      {
        title: 'Tests, fiabilité et packaging',
        status: 'current',
        description: 'La démarche V1 combine tests automatisés, contrôles de lint et build, vérification des migrations SQLite, tests de continuité et mémoire, contrôles de sécurité et vérification avant packaging.',
        items: ['Plus de 2 700 tests automatisés, ESLint sans erreur et suites d’évaluation (confidentialité, mode distant, smoke) au dernier audit du 22/11/2026.', 'Des tests E2E sont utilisés lorsqu’ils sont disponibles ; les validations physiques restent distinguées des tests automatisés.', 'Le packaging macOS x64 peut être construit pour un usage interne.', 'Noon est une Internal Alpha : signature Developer ID, notarisation Apple et validation complète de distribution ne sont pas finalisées.'],
      },
      {
        title: 'Au-delà d’un simple chatbot',
        status: 'current',
        description: 'Noon associe mémoire persistante, local-first, projets, proactivité, outils, intégrations, automatisations, multi-provider et continuité, tout en gardant le contrôle utilisateur pour les décisions sensibles.',
      },
    ],
    challenge: 'Construire un assistant personnel capable de conserver une identité, une mémoire et des règles cohérentes tout en orchestrant plusieurs modèles, services externes et fonctionnalités locales. La difficulté est de concilier expérience utilisateur, confidentialité, IA, mémoire, automatisation, intégrations et fiabilité.',
    solution: 'La solution repose sur une architecture modulaire, une mémoire locale, un Model Router, la séparation entre UI, logique, données et providers, des permissions explicites, des tests automatisés, la validation utilisateur pour les actions sensibles et une abstraction des fournisseurs.',
    results: ['Noon est utilisable au quotidien sur mon Mac : voix, chat, mémoire persistante, Mode DEV, Control Center, intégrations natives et connecteurs MCP sont réunis dans une même application.', 'L’orchestration multi-provider (OpenAI, Claude, Gemini) de la V2 est en place ; la roadmap V3 porte sur la continuité Mac / iPhone.', 'Noon reste une version interne (Internal Alpha, version 1.0.6) et n’est pas encore distribuée publiquement.'],
    roadmap: [
      {
        version: 'V2',
        title: 'Intelligence multi-provider et proactivité',
        status: 'progress',
        description: 'Orchestration de plusieurs intelligences (OpenAI, Claude, Gemini) sans confondre les providers avec l’identité Noon : le routage et le Mode DEV multi-modèles sont en place, la proactivité continue d’évoluer.',
        items: ['Couche d’abstraction provider et routage selon coût, qualité, confidentialité, latence et disponibilité.', 'Second avis d’un autre modèle lorsque nécessaire, fournisseurs cloud et modèles locaux, délégation vers des outils spécialisés.', 'Amélioration de la proactivité, de la compréhension des projets, de l’agenda et des priorités.'],
      },
      {
        version: 'V3',
        title: 'Continuité privée multi-appareils',
        status: 'roadmap',
        description: 'Étendre Noon à Mac et iPhone avec une continuité privée et une synchronisation adaptée aux données concernées.',
        items: ['Synchronisation chiffrée des conversations, projets, rappels, préférences et contexte adapté.', 'Coffre local du Mac conservé pour les données critiques, avec séparation explicite des données synchronisées.', 'Reprise d’une tâche sur un autre appareil et raisonnement davantage orienté objectifs.'],
      },
      {
        version: 'V4',
        title: 'Plateforme d’assistants spécialisés',
        status: 'vision',
        description: 'Faire évoluer Noon vers une couche centrale capable d’héberger des assistants spécialisés avec des identités, mémoires, règles, outils et permissions isolés.',
        items: ['Assistants personnel, créatif, administratif, projet ou développement.', 'Noon conserve le contrôle des identités, permissions, sécurité, mémoire et orchestration.', 'Mode DEV natif prévu avec VS Code : analyse du dépôt, règles de projet et branche Git ; modification de plusieurs fichiers et usage du terminal.', 'Boucle prévue de tests, lint, build, détection d’erreurs, correction, vérification des régressions et analyse du diff.', 'Auto Router prévu : solution locale ou gratuite lorsque suffisante, provider peu coûteux, puis modèle plus puissant selon complexité, échecs, confidentialité, qualité, latence et coût.', 'Validation humaine requise avant tout commit ou push.'],
      },
      {
        version: 'V5',
        title: 'Système personnel IA',
        status: 'vision',
        description: 'Vision cible d’un système personnel quotidien, multi-appareils, multimodal et proactif, capable d’orchestrer modèles, agents, mémoire et automatisations contrôlées.',
        items: ['Mémoire longue durée structurée et compréhension des projets et objectifs.', 'Assistants spécialisés, Mode DEV avancé, intégrations profondes et confidentialité local-first.', 'L’utilisateur reste décisionnaire pour les actions sensibles.'],
      },
      {
        version: 'V5+',
        title: 'Vision long terme',
        status: 'vision',
        description: 'Axes de réflexion sans numéro de version formel : meilleure intelligence locale, autonomie hors ligne, personnalisation et expérience Mac/mobile cohérente.',
        items: ['Moins de dépendance à un provider unique.', 'Automatisations plus riches et écosystème d’assistants spécialisés.', 'Amélioration continue du Mode DEV.'],
      },
    ],
    improvements: ['Signature et notarisation macOS.', 'Valider en conditions réelles chaque connecteur MCP, compte par compte.', 'Amélioration continue de la voix.', 'Tests réels de sleep / wake et du comportement packagé.', 'Amélioration du routage IA.', 'Développement futur du Mode DEV.', 'Préparation du multi-device.'],
  },
  {
    // Site de production réalisé pour une artiste : vitrine, portfolio administrable et réservations.
    slug: 'la-cartonancienne',
    name: 'La Cartonancienne',
    description: 'Site d’artiste en production : vitrine illustrée, portfolio administrable et réservation de tirages de tarot avec agenda, Supabase et e-mails Resend.',
    url: 'https://github.com/arnaudpiette/Cartonancienne',
    siteUrl: 'https://www.lacartonancienne.com',
    stack: ['Astro', 'TypeScript', 'SCSS', 'Supabase', 'PostgreSQL', 'Row Level Security', 'Resend', 'Sharp', 'Vercel', 'Git'],
    filters: ['front-end', 'back-end', 'typescript', 'css'],
    featured: true,
    cover: { src: '/projets/dev/la-cartonancienne/cover.webp', alt: 'Page d’accueil de La Cartonancienne : « Tout commence par un signe » au-dessus d’un œuf en céramique peint', type: 'cover' },
    gallery: [
      { src: '/projets/dev/la-cartonancienne/tarot.webp', alt: 'Page Tarot de La Cartonancienne', type: 'desktop' },
      { src: '/projets/dev/la-cartonancienne/ateliers.webp', alt: 'Page Ateliers de La Cartonancienne', type: 'desktop' },
      { src: '/projets/dev/la-cartonancienne/mobile-accueil.webp', alt: 'Accueil de La Cartonancienne sur smartphone', type: 'mobile' },
      { src: '/projets/dev/la-cartonancienne/mobile-reservation.webp', alt: 'Parcours de réservation d’un tirage en quatre étapes sur smartphone', type: 'mobile' },
    ],
    projectType: 'Projet client en production — conception et développement',
    seoTitle: 'La Cartonancienne — Site Astro et réservation Supabase — Arnaud Piette',
    context: 'La Cartonancienne est l’univers de Séverine Piette, illustratrice, céramiste et tarologue. Le site devait présenter ses œuvres avec l’élégance d’un cabinet de curiosités, tout en lui permettant de gérer seule son portfolio et ses rendez-vous de tarot, sans compétence technique.',
    objectives: [
      'Créer une identité web éditoriale fidèle à l’univers de l’artiste.',
      'Présenter illustrations, céramiques, tarot et ateliers avec des images optimisées.',
      'Permettre la réservation en ligne de tirages, sans double réservation possible.',
      'Donner à l’artiste un espace d’administration pour son agenda et ses œuvres.',
      'Envoyer les confirmations par e-mail avec une invitation de calendrier.',
      'Protéger les données : écritures réservées au compte administrateur.',
    ],
    architectureFlow: ['Pages Astro (SSR)', 'Routes API Astro', 'Supabase Auth + RLS', 'PostgreSQL (RPC, contraintes)', 'Resend (e-mails + .ics)', 'Vercel'],
    architectureTitle: 'Architecture',
    architectureDescription: 'Astro rend les pages publiques et l’espace d’administration côté serveur sur Vercel. Les routes API appellent Supabase : l’authentification identifie l’administratrice, les politiques Row Level Security bloquent toute autre écriture, et des fonctions PostgreSQL portent la logique de réservation. Les e-mails partent par Resend depuis le serveur.',
    features: [
      'Pages Bonjour, Illustration, Céramique, Tarot, Ateliers, Presse et Contact, en responsive.',
      'Parcours de réservation en quatre étapes : tirage, date et horaire, coordonnées, vérification.',
      'Agenda d’administration : ouverture des plages, déplacement et annulation de rendez-vous.',
      'Gestion du portfolio : ajout, publication et ordre des œuvres depuis l’administration.',
      'E-mails de confirmation, de modification et d’annulation avec invitation .ics.',
      'Images originales transformées en WebP responsives au build par Astro et Sharp.',
    ],
    sections: [
      {
        title: 'Réservation sans double rendez-vous',
        status: 'current',
        description: 'La règle métier la plus sensible est confiée à la base de données plutôt qu’au code de l’interface.',
        items: [
          'Une contrainte d’exclusion PostgreSQL interdit deux rendez-vous actifs qui se chevauchent, même si deux personnes réservent à la même seconde.',
          'Les créneaux publics sont calculés par une fonction SQL à partir des seules plages ouvertes par l’artiste : aucun créneau n’est inventé.',
          'Les instants sont stockés en UTC et affichés en heure de Paris.',
        ],
      },
      {
        title: 'Notifications fiables',
        status: 'current',
        description: 'Un e-mail qui échoue ne doit ni annuler un rendez-vous, ni partir deux fois.',
        items: [
          'Boîte d’envoi par destinataire, avec état, erreur et compteur de tentatives.',
          'Bail SQL atomique : deux relances simultanées ne produisent qu’un seul envoi.',
          'Mode simulation par défaut, envoi réel activé seulement par configuration serveur.',
          'Identifiant .ics stable : la modification ou l’annulation met à jour le même événement du calendrier.',
        ],
      },
    ],
    security: [
      'Row Level Security sur toutes les tables : seul le compte doté du rôle administrateur peut écrire.',
      'Images téléversées contrôlées (format, poids, résolution), redressées et réencodées.',
      'Bucket de stockage privé ; seules les œuvres publiées sont servies.',
      'Clés et adresses sensibles en variables d’environnement serveur, jamais dans le dépôt.',
    ],
    challenge: 'Allier un site très éditorial, presque artisanal, à une mécanique de réservation qui ne doit jamais se tromper : pas de double rendez-vous, pas d’e-mail perdu ni envoyé deux fois, et une administration assez simple pour une artiste.',
    solution: 'Le design a été conçu comme un cabinet de curiosités (typographie Bodoni, illustrations de l’artiste, parcours numérotés). Côté technique, les garanties critiques vivent dans PostgreSQL (contrainte d’exclusion, fonctions, RLS), ce qui les rend vraies quel que soit le client qui appelle la base.',
    results: ['Le site est en ligne sur lacartonancienne.com.', 'L’artiste dispose d’un espace pour ouvrir ses créneaux et gérer ses œuvres ; la réservation et les notifications ont été validées sur une base de recette.'],
    improvements: ['Rejouer toutes les migrations sur une base vierge isolée pour valider l’installation de zéro.', 'Ajouter des tests automatisés sur les fonctions de réservation.', 'Compléter les contenus encore à confirmer (tarifs, dates d’ateliers, liens presse).'],
  },
  {
    // Projet 6 OpenClassrooms, refait de bout en bout en décembre 2026 : carnet de lecture, animation et API.
    slug: 'dev-web-livres',
    openClassrooms: true,
    name: 'Mon Vieux Grimoire',
    description: 'Carnet de lecture en ligne : une ouverture en WebGL, un catalogue en rayons, des livres qui s’ouvrent et une API Express / MongoDB qui garde chaque page privée.',
    url: 'https://github.com/arnaudpiette/Dev-Web-livres',
    siteUrl: 'https://arnaudpiette.github.io/Dev-Web-livres/',
    stack: ['React', 'React Router', 'Vite', 'WebGL', 'Web Animations', 'CSS', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'bcrypt', 'Sharp', 'Cloudinary', 'Vitest'],
    filters: ['front-end', 'back-end', 'javascript', 'react', 'node', 'express'],
    featured: true,
    cover: { src: '/projets/dev/mon-vieux-grimoire/accueil.webp', alt: 'Page d’accueil de Mon Vieux Grimoire sur ordinateur', type: 'desktop' },
    cardCover: { src: '/projets/dev/mon-vieux-grimoire/accueil.webp', alt: 'Page d’accueil de Mon Vieux Grimoire, avec son logo aux trois livres', type: 'desktop' },
    gallery: [
      { src: '/projets/dev/mon-vieux-grimoire/ouverture-pages.webp', alt: 'Ouverture du site : des pages imprimées se tournent, dessinées en WebGL', type: 'desktop' },
      { src: '/projets/dev/mon-vieux-grimoire/catalogue.webp', alt: 'Catalogue rangé en rayons, avec recherche, filtre par genre et tri', type: 'desktop' },
      { src: '/projets/dev/mon-vieux-grimoire/rayons.webp', alt: 'Rayons Manga et Ado, chacun sur une ligne qui défile avec ses flèches', type: 'desktop' },
      { src: '/projets/dev/mon-vieux-grimoire/livre-couverture.webp', alt: 'Animation du livre : la couverture quitte l’étagère avant de pivoter', type: 'desktop' },
      { src: '/projets/dev/mon-vieux-grimoire/livre-ouvert.webp', alt: 'Livre ouvert, avec l’état de lecture, la note, la date et le texte personnel', type: 'desktop' },
      { src: '/projets/dev/mon-vieux-grimoire/grimoire.webp', alt: 'Mon grimoire : étagère des livres lus du compte démo', type: 'desktop' },
      { src: '/projets/dev/mon-vieux-grimoire/ajouter.webp', alt: 'Ajout d’un livre : la recherche « Germinal » propose cinq livres', type: 'desktop' },
      { src: '/projets/dev/mon-vieux-grimoire/pied-de-page.webp', alt: 'Pied de page, avec mentions légales, conditions d’utilisation et vie privée', type: 'desktop' },
      { src: '/projets/dev/mon-vieux-grimoire/mobile-accueil.webp', alt: 'Page d’accueil sur téléphone', type: 'mobile' },
      { src: '/projets/dev/mon-vieux-grimoire/mobile-rayons.webp', alt: 'Rayons par genre sur téléphone', type: 'mobile' },
      { src: '/projets/dev/mon-vieux-grimoire/mobile-ajouter.webp', alt: 'Recherche d’un livre à ajouter sur téléphone, avec un livre déjà au catalogue signalé', type: 'mobile' },
      { src: '/projets/dev/mon-vieux-grimoire/mobile-livre.webp', alt: 'Livre ouvert et page personnelle sur téléphone', type: 'mobile' },
    ],
    context: 'Mon Vieux Grimoire vient du projet 6 du parcours Développeur web d’OpenClassrooms, une API de notation de livres. En décembre 2026, j’ai refait l’interface, l’animation et l’API pour en faire un vrai carnet de lecture : on cherche un livre, il s’ouvre, et sa page de droite est à soi. La version d’origine reste consultable dans le dépôt, sous le tag v1-openclassrooms.',
    objectives: [
      'Passer d’un exercice d’API à un site complet, en ligne et utilisable.',
      'Faire de l’ouverture du livre le geste central, sans bibliothèque d’animation.',
      'Garder privées les notes de lecture de chacun.',
      'Ne rien perdre de ce qui est écrit, même sans compte ou en cas de coupure.',
      'Permettre d’essayer le site en un clic, sans inscription.',
    ],
    architectureFlow: ['Site React / Vite', 'API Express', 'Modèles Mongoose', 'MongoDB Atlas', 'Cloudinary'],
    architectureDescription: 'Le site est publié sur GitHub Pages et sur Vercel. Il appelle une API Express hébergée sur Render, qui vérifie le jeton, applique les droits et parle à MongoDB Atlas. Les couvertures sont allégées par Sharp, puis rangées sur Cloudinary.',
    features: [
      'Ouverture animée : des pages de Proust, Voltaire, Flaubert, Verne et Zola se tournent, et la dernière devient le site.',
      'Livre qui s’ouvre depuis la grille, animation réversible à tout moment, avec une adresse propre à chaque livre.',
      'Page personnelle : à lire, en cours ou lu, note, date et quelques lignes, enregistrées automatiquement.',
      'Catalogue en rayons : ajouts récents, mieux notés, puis une ligne par genre qui défile aux flèches ou au doigt. Les genres peu fournis sont réunis dans « À découvrir aussi ».',
      'Recherche par titre ou auteur, filtre parmi 16 genres et tri.',
      'Ajout rapide : Open Library, complétée par la BnF, propose le livre à partir de son titre, et les doublons sont signalés.',
      'Partage du lien d’un livre, sans jamais y joindre la note ni le texte personnels.',
      'Compte démo en un clic, remis en état chaque jour. Ses ajouts restent invisibles pour les autres.',
    ],
    challenge: 'Deux difficultés se répondaient. Côté interface, la couverture doit quitter sa place dans la grille, pivoter et laisser voir les pages, puis pouvoir repartir à tout instant. Côté serveur, un même livre porte une moyenne publique et des pages strictement privées, et deux notes envoyées en même temps ne doivent pas s’écraser.',
    solution: 'L’ouverture du livre repose sur l’API Web Animations et la 3D du CSS ; les pages imprimées de l’accueil sont dessinées en WebGL. Côté serveur, les pages privées ont leur propre collection et chaque requête est limitée à l’utilisateur du jeton. La note et la moyenne sont calculées par la base dans une seule opération.',
    sections: [{
      title: 'Problèmes résolus après la mise en ligne',
      items: [
        'La recherche de livres échouait en ligne : Open Library ne répondait pas à l’hébergeur de l’API. Le navigateur interroge maintenant lui-même les catalogues, puis l’API trie les résultats et repère les doublons.',
        'Le serveur gratuit se met en veille. Une copie du catalogue public, prise à la construction du site, s’affiche tout de suite pendant son réveil.',
        'Les rayons sont composés en une seule demande à l’API, et un même livre n’apparaît pas à la fois dans les ajouts récents et les mieux notés.',
      ],
    }],
    performance: [
      'Catalogue visible sans attendre le réveil du serveur.',
      'Couvertures allégées par Sharp et servies par Cloudinary.',
    ],
    seo: [
      'Une page par livre pour les moteurs de recherche, avec titre, description et image de partage.',
      'Plan du site et adresses de référence, car le site est publié à deux endroits.',
    ],
    security: [
      'Pages de lecture accessibles à leur seul auteur, l’identité venant toujours du jeton.',
      'Mots de passe hachés avec bcrypt et sessions par JWT.',
      'Nombre de tentatives limité sur la connexion, l’inscription, le compte démo et la recherche.',
      'Images acceptées en JPEG, PNG ou WebP, 5 Mo au plus.',
      'Le serveur refuse de démarrer si un réglage indispensable manque.',
    ],
    accessibility: [
      'Si le système demande moins d’animations, le livre apparaît sans voler.',
      'Un bouton met en pause la signature animée de l’accueil.',
      'Erreurs et attentes longues annoncées aux lecteurs d’écran sur l’accès au compte démo.',
    ],
    results: [
      'Un site en ligne, avec 100 livres au catalogue fin décembre 2026.',
      '115 tests automatisés réussis : 56 pour l’API et 59 pour l’interface.',
      'Un projet d’école devenu un produit complet, de l’identité à la mise en ligne.',
    ],
    improvements: ['Documenter l’API avec OpenAPI / Swagger.', 'Ajouter des tests de bout en bout du parcours de lecture.', 'Passer l’API sur un hébergement qui ne se met pas en veille.'],
  },
  {
    // Site de lancement du jeu Call of Light, d'après la direction artistique n° 1.
    slug: 'call-of-light',
    name: 'Call of Light',
    description: 'Page de lancement d’un jeu vidéo PC : une introduction pilotée au défilement, dessinée en WebGL, où une lame tranche tout ce qui passe à l’écran. Avec un mini-jeu, sans framework.',
    url: 'https://github.com/arnaudpiette/Call-of-light',
    siteUrl: 'https://calloflight.arnaudpiette.com/',
    stack: ['JavaScript', 'Three.js', 'WebGL', 'GLSL', 'GSAP', 'ScrollTrigger', 'Lenis', 'Canvas 2D', 'Web Audio', 'HTML', 'CSS', 'Vite', 'Python', 'Vercel'],
    filters: ['front-end', 'javascript', 'css', 'vite'],
    featured: true,
    cover: { src: '/projets/dev/call-of-light/manette-visuel.webp', alt: 'Manette de jeu noire tranchée en deux, circuits apparents et éclats en suspension', type: 'desktop' },
    cardCover: { src: '/projets/dev/call-of-light/carte.webp', alt: 'Manette de jeu noire tranchée en deux, circuits apparents et éclats en suspension', type: 'desktop' },
    shareImage: { src: '/projets/call-of-light/partage-affiche.jpg', alt: 'Affiche de Call of Light : Amaterasu, sabre en feu, devant un torii embrasé sous l’éclipse' },
    gallery: [
      { src: '/projets/dev/call-of-light/manette.webp', alt: 'Ouverture sur une page blanche : le titre géant, une manette noire et des pétales de cerisier qui tombent devant et derrière elle', type: 'desktop' },
      { src: '/projets/dev/call-of-light/manette-tranchee.webp', alt: 'La manette est coupée en deux et laisse voir ses circuits, la lame a soufflé les pétales : « Toute lumière a disparu »', type: 'desktop' },
      { src: '/projets/dev/call-of-light/page-fendue.webp', alt: 'La page blanche se fend en deux et l’affiche du jeu apparaît dans la fente', type: 'desktop' },
      { src: '/projets/dev/call-of-light/affiche.webp', alt: 'L’affiche du jeu : Amaterasu en garde sous le torii embrasé, les monstres au loin, et le logo posé sur le même axe', type: 'desktop' },
      { src: '/projets/dev/call-of-light/affiche-tranchee.webp', alt: 'La lame tranche l’affiche en biais, la forêt verte et son torii apparaissent derrière', type: 'desktop' },
      { src: '/projets/dev/call-of-light/pitch.webp', alt: 'Le mot PITCH, écrit par la lame sous le torii vert, et l’histoire du jeu', type: 'desktop' },
      { src: '/projets/dev/call-of-light/bambous.webp', alt: 'La lame traverse la haie de bambous et tranche les troncs un par un', type: 'desktop' },
      { src: '/projets/dev/call-of-light/duel.webp', alt: 'Amaterasu et son double croisent le fer : « La dernière lumière porte un nom »', type: 'desktop' },
      { src: '/projets/dev/call-of-light/lettres.webp', alt: 'Les lettres d’AMATERASU se croisent pour former USARETAMA', type: 'desktop' },
      { src: '/projets/dev/call-of-light/armes.webp', alt: 'Choix des armes : l’étoile de jade et ses statistiques', type: 'desktop' },
      { src: '/projets/dev/call-of-light/jeu-exploration.webp', alt: '« En jeu » : le village à explorer, en plein écran avec son plan, et les huit chapitres de la scène', type: 'desktop' },
      { src: '/projets/dev/call-of-light/jeu-marchand.webp', alt: '« En jeu » : le marchand ambulant, ses articles s’allument tour à tour', type: 'desktop' },
      { src: '/projets/dev/call-of-light/jeu-pont.webp', alt: '« En jeu » : le combat sur le pont suspendu, les planches tombent dans le torrent', type: 'desktop' },
      { src: '/projets/dev/call-of-light/jeu-belvedere.webp', alt: '« En jeu » : le belvédère enneigé sous l’éclipse, un coffre de vie et la vallée à explorer', type: 'desktop' },
      { src: '/projets/dev/call-of-light/jeu-equipement.webp', alt: '« En jeu » : l’écran d’équipement, les cinq armes s’allument tour à tour', type: 'desktop' },
      { src: '/projets/dev/call-of-light/jeu-coupe.webp', alt: '« En jeu » : la lame ouvre le marais sur le combat suivant', type: 'desktop' },
      { src: '/projets/dev/call-of-light/jeu-scorpion.webp', alt: '« En jeu » : le Scorpion des abîmes, le plan où l’étoile de jade s’allume dans la barre d’armes', type: 'desktop' },
      { src: '/projets/dev/call-of-light/jeu-cerf.webp', alt: '« En jeu » : dans la neige, sous l’éclipse, Amaterasu tranche le Cerf de l’ombre d’un trait de lumière, 960 points de dégâts', type: 'desktop' },
      { src: '/projets/dev/call-of-light/jeu-combat.webp', alt: '« En jeu » : le cercle solaire face à Usaretama, avec la barre des quatre armes', type: 'desktop' },
      { src: '/projets/dev/call-of-light/entaille.webp', alt: 'Mini-jeu « Faites chauffer votre lame », niveau expert : des monstres à trancher dans le sens de leur trait de lumière, au milieu des pandas à éviter', type: 'desktop' },
      { src: '/projets/dev/call-of-light/partage.webp', alt: 'Fin de partie : le rang, le score, le record à battre et le lien « Partager mon score »', type: 'desktop' },
      { src: '/projets/dev/call-of-light/salon.webp', alt: 'Scène du salon : les personnages jouent sur le canapé pendant que le journal de partie se remplit', type: 'desktop' },
      { src: '/projets/dev/call-of-light/final.webp', alt: 'Fin de page : Amaterasu devant le torii en feu, le logo et le bouton « Être averti de la sortie »', type: 'desktop' },
      { src: '/projets/dev/call-of-light/sortie.webp', alt: 'Fenêtre « Disponible en 2027 » : laisser son adresse e-mail pour être averti de la sortie', type: 'desktop' },
      { src: '/projets/dev/call-of-light/mobile-manette.webp', alt: 'Ouverture sur téléphone, sous les pétales de cerisier', type: 'mobile' },
      { src: '/projets/dev/call-of-light/mobile-affiche.webp', alt: 'L’affiche en version verticale sur téléphone : le soleil, le torii et le logo sont alignés', type: 'mobile' },
      { src: '/projets/dev/call-of-light/mobile-duel.webp', alt: 'Duel sur téléphone', type: 'mobile' },
      { src: '/projets/dev/call-of-light/mobile-armes.webp', alt: 'Choix des armes sur téléphone', type: 'mobile' },
      { src: '/projets/dev/call-of-light/mobile-combat.webp', alt: 'Combat animé et barre d’armes sur téléphone', type: 'mobile' },
      { src: '/projets/dev/call-of-light/mobile-marchand.webp', alt: 'Le marchand ambulant sur téléphone', type: 'mobile' },
      { src: '/projets/dev/call-of-light/mobile-pont.webp', alt: 'Le pont suspendu sur téléphone, avec la carte en haut à droite', type: 'mobile' },
      { src: '/projets/dev/call-of-light/mobile-cerf.webp', alt: 'Le Cerf de l’ombre sur téléphone, avec la carte en haut à droite', type: 'mobile' },
      { src: '/projets/dev/call-of-light/mobile-salon.webp', alt: 'Scène du salon sur téléphone', type: 'mobile' },
      { src: '/projets/dev/call-of-light/mobile-final.webp', alt: 'Image finale et bouton « Être averti de la sortie » sur téléphone', type: 'mobile' },
      { src: '/projets/dev/call-of-light/mobile-sortie.webp', alt: 'Fenêtre « Disponible en 2027 » sur téléphone', type: 'mobile' },
    ],
    projectType: 'Projet personnel — site de lancement',
    seoTitle: 'Call of Light — Site de lancement en WebGL — Arnaud Piette',
    context: 'Call of Light est un jeu vidéo dont j’ai imaginé l’histoire, le nom et trois directions artistiques. La première, celle du samouraï, a donné une campagne où tout est coupé en deux. Le site de lancement reprend cette idée et la met en mouvement : on fait défiler la page, et la lumière tranche une manette, la page elle-même, l’affiche du jeu, puis une forêt de bambous.',
    objectives: [
      'Raconter l’univers du jeu en un seul geste, le défilement.',
      'Donner du relief et du mouvement à des illustrations fixes.',
      'Garder la même mise en scène sur ordinateur et sur téléphone, en portrait comme en paysage.',
      'Rester lisible sans WebGL et avec les animations réduites.',
    ],
    architectureTitle: 'Architecture',
    architectureFlow: ['Défilement (Lenis)', 'Chronologie GSAP', 'État partagé', 'Three.js et Canvas 2D'],
    architectureDescription: 'La chronologie de l’introduction est liée au défilement et écrit dans un état commun : avancée dans la forêt, position de la lame, écartement des deux moitiés. À chaque image, le moteur WebGL et la couche d’effets 2D lisent cet état et dessinent. On peut donc remonter la page et rejouer chaque coupe à l’envers. Le reste du site est en HTML, CSS et JavaScript, assemblé par Vite.',
    features: [
      'Introduction en six temps : la manette, l’affiche, la forêt et le pitch, les bambous, le duel, le nom du héros.',
      'Nom du héros qui se retourne : les lettres d’AMATERASU se croisent et donnent USARETAMA.',
      'Quatre armes à comparer, à la souris, au doigt ou avec les touches 1 à 4.',
      '« En jeu » : quinze plans animés en plein écran, répartis en huit chapitres, qu’une lame ouvre l’un sur l’autre. L’exploration suit un parcours : le village, un premier combat, la forge, l’échoppe, le pont suspendu, puis le belvédère sous l’éclipse. Les combats montent jusqu’au Cerf de l’ombre, puis au double du héros.',
      'Au doigt, un geste fait avancer d’un seul plan, quelle que soit sa force.',
      'Affiche du jeu en deux versions, couchée ou debout, choisie selon l’écran et échangée quand on tourne le téléphone.',
      'Barre d’armes pendant les combats, avec une arme de plus à chaque lieu, jusqu’à quatre.',
      'Mini-jeu « Faites chauffer votre lame » : trancher chaque monstre dans le sens de son trait de lumière, sans toucher les pandas. Trois vies, trois niveaux, puis des niveaux expert sans fin, de plus en plus rapides. Le meilleur score de tous les visiteurs reste affiché.',
      'Partage du score : une image dessinée dans le navigateur et un lien de défi, qui ouvre la page sur le mini-jeu avec le score à battre.',
      'Son coupé au départ, activé par un bouton : électro japonaise et bruitages de cinéma, une voix par arme, et des fonds sonores qui suivent la page.',
      'Scène du salon, où le journal de la partie se remplit au défilement.',
      'Touche Espace pour passer d’une scène à la suivante.',
      'Armes et image finale animées : le feu court sur les lames, la brume glisse, les monstres clignent des yeux.',
      'Fin de page en plein écran, avec un bouton qui attise le feu de l’image quand on l’approche.',
      'Fenêtre « Disponible en 2027 », ouverte par tous les boutons « Être averti » : le visiteur laisse son e-mail, gardé dans un stockage privé. Le projet y est présenté comme fictif.',
      'Lien « Passer l’intro », toujours visible pendant l’introduction.',
    ],
    sections: [
      {
        title: 'Le moteur visuel',
        items: [
          'Relief : chaque illustration est accompagnée d’une carte de profondeur, lue par un shader écrit pour le site. L’image réagit à la souris et au défilement.',
          'Haie de bambous : l’illustration est découpée tronc par tronc. Chaque tronc est une pièce 3D bombée, posée à sa profondeur, qui tombe quand la lame l’atteint.',
          'Coupes : le bord de l’image devient incandescent, puis refroidit. Le nom affiché par-dessus se sépare selon la même droite.',
          'Images vivantes : un second shader, piloté par une carte d’énergie propre à chaque illustration, fait circuler la lumière dans les lames et les torii sans déformer les visages ni les logos.',
          'Scènes de jeu : un troisième shader anime le relief, les tissus, les herbes, la respiration des monstres, les éclairs, la pluie, la neige et les barres de vie, à partir de repères notés pour chaque plan.',
          'Étincelles, braises et traits de lame sont dessinés en Canvas 2D au-dessus de la scène.',
        ],
      },
      {
        title: 'Préparation des images',
        description: 'Des scripts Python, gardés dans le dépôt, préparent les illustrations avant leur arrivée sur le site.',
        items: [
          'Calcul des cartes de profondeur avec un modèle exécuté en local.',
          'Calcul des cartes d’énergie : où se trouvent le feu et la foudre dans l’image, et dans quel sens ils circulent.',
          'Nettoyage des scènes de jeu : la barre d’armes peinte dans l’image est effacée, car le site dessine la sienne.',
          'Détourage des seize personnages à partir de deux versions, sur fond blanc et sur fond noir, pour garder la lumière des lames et des yeux.',
        ],
      },
      {
        title: 'Le son',
        description: 'Une quarantaine de sons, entre électro japonaise et bruitages de cinéma, fabriqués en Python.',
        items: [
          'Taiko, flûte shakuhachi, koto, basses, feu et pluie sont calculés, puis lus avec Web Audio.',
          'Les lames partent de vraies prises de son de métal, du domaine public, retravaillées pour approcher le son des films de samouraïs.',
          'Les sons de l’introduction sont posés sur la même chronologie que les images : ils suivent le défilement.',
          'Rien n’est téléchargé tant que le visiteur n’a pas activé le son.',
        ],
      },
      {
        title: 'Côté serveur',
        description: 'Deux fonctions Vercel, pour le record et pour les inscriptions.',
        items: [
          'Record : le serveur rejoue le calcul des points et refuse une partie impossible.',
          'Inscriptions : une adresse n’est gardée qu’une fois, les robots et les envois trop rapprochés sont freinés.',
          'Règles de sécurité du navigateur (CSP) et mesure des visites sans cookie.',
        ],
      },
    ],
    performance: [
      'Grandes illustrations disponibles en deux tailles, choisies selon l’écran et la carte graphique.',
      'Images décodées hors du fil principal, puis envoyées une par une à la carte graphique.',
      'Finesse du rendu plafonnée, plus bas sur téléphone.',
      'Version allégée pour les téléphones modestes : images plus petites, dessin simplifié, mémoire rendue dès que l’introduction est passée.',
      'La scène 3D s’arrête dès que l’introduction sort de l’écran.',
      'Les images animées ne tournent que lorsqu’elles sont visibles, et libèrent leur mémoire une fois loin de l’écran.',
    ],
    seo: [
      'Titre, description et image de partage dédiés.',
      'Textes de la page présents dans le HTML, et non dessinés dans la scène 3D.',
    ],
    accessibility: [
      'Lien « Passer l’intro » accessible au clavier, qui mène droit aux armes.',
      'Si le système demande moins d’animations, les effets sont coupés.',
      'Armes, scènes de jeu et fenêtre de sortie utilisables au clavier, avec un focus visible.',
      'Textes alternatifs sur les visuels du jeu et score annoncé aux lecteurs d’écran.',
    ],
    challenge: 'Trancher une image fixe et y croire. La coupe devait traverser au même endroit le décor en WebGL, les étincelles en 2D et les textes en HTML, rester fluide au défilement et pouvoir se rejouer à l’envers. Sur téléphone, il fallait aussi supporter la rotation de l’écran, qui change la longueur de toute la page.',
    solution: 'Toutes les couches partagent le même état et la même géométrie : la même droite découpe l’image et le texte. Quand le téléphone tourne, le site retient la scène regardée plutôt qu’une position en pixels, et y revient. Si la carte graphique lâche, les illustrations fixes prennent le relais jusqu’à son retour.',
    results: [
      'Un site en ligne, sur son propre sous-domaine.',
      'Une idée de campagne, « tout est tranché en deux », tenue de l’affiche jusqu’au code.',
      'Un projet mené de bout en bout : histoire, nom, direction artistique et développement.',
    ],
    improvements: [
      'Mettre en place des tests automatisés du parcours.',
    ],
  },
  {
    // Fiche de référence complète pour la première étude de cas DEV.
    slug: 'kasa',
    openClassrooms: true,
    cover: { src: '/projets/dev/kasa/cover.webp', alt: 'Interface d’accueil Kasa présentant les logements', type: 'cover' },
    gallery: [
      { src: '/projets/dev/kasa/detail-01.webp', alt: 'Fiche détaillée d’un logement Kasa', type: 'desktop' },
      { src: '/projets/dev/kasa/mobile-01.webp', alt: 'Fiche logement Kasa en affichage mobile', type: 'mobile' },
    ],
    name: 'Kasa',
    description: 'Application front-end responsive de location immobilière développée avec React.',
    url: 'https://github.com/arnaudpiette/Kasa',
    stack: ['React', 'JavaScript', 'JSX', 'React Router', 'Sass', 'Vite', 'Git'],
    filters: ['front-end', 'react', 'javascript', 'css', 'vite'],
    featured: true,
    context: 'Kasa est une plateforme de location immobilière. Dans le cadre de ce projet OpenClassrooms, l’objectif était de reconstruire son interface front-end à partir de maquettes fournies, en mettant en place une architecture React réutilisable et responsive.',
    objectives: [
      'Intégrer les maquettes desktop et mobile.',
      'Construire l’application avec React.',
      'Créer des composants réutilisables.',
      'Mettre en place la navigation avec React Router.',
      'Afficher dynamiquement les logements à partir de données JSON.',
      'Gérer les URLs de logements invalides avec une page 404.',
      'Assurer une interface responsive.',
    ],
    architecture: ['Header', 'Footer', 'Layout', 'Banner', 'AccommodationCard', 'Collapse', 'Slideshow', 'Rating'],
    features: [
      'Liste des logements générée à partir des données JSON.',
      'Fiche logement dynamique et navigation basée sur son identifiant.',
      'Slideshow des photos avec navigation circulaire.',
      'Masquage des contrôles lorsque le logement ne possède qu’une image.',
      'Blocs Collapse réutilisables et affichage de la note.',
      'Page 404 pour les URLs invalides.',
      'Interface responsive desktop et mobile.',
    ],
    challenge: 'Transformer les maquettes en composants réutilisables tout en conservant des comportements différents selon les données et les tailles d’écran. Le Slideshow s’adapte à une ou plusieurs images, le Collapse à son état ouvert ou fermé, la note est calculée depuis la donnée et le logement est récupéré depuis l’identifiant présent dans l’URL.',
    solution: 'L’interface est découpée en composants React. Les props transmettent les données, les données JSON constituent la source des logements, React Router gère le routage dynamique et la logique conditionnelle adapte le rendu aux données. Les styles Sass/CSS assurent le responsive.',
    results: ['L’application permet de naviguer entre les logements et d’afficher leurs informations dynamiquement.', 'L’interface reste cohérente entre desktop et mobile grâce à une architecture basée sur des composants réutilisables.'],
    improvements: ['Connecter l’interface à une API réelle.', 'Ajouter des tests automatisés.', 'Améliorer encore la gestion des états de chargement et d’erreur.', 'Poursuivre les optimisations d’accessibilité.'],
  },
  {
    // Projet final OpenClassrooms : portfolio professionnel responsive.
    slug: 'portfolio',
    name: 'Portfolio',
    description: 'Portfolio Astro réunissant direction artistique et développement web, avec une mosaïque interactive en Canvas.',
    url: 'https://github.com/arnaudpiette/Portfolio',
    stack: ['Astro', 'JavaScript', 'CSS', 'HTML5', 'Canvas API', 'Vite', 'SEO', 'Accessibilité', 'Git'],
    filters: ['front-end', 'javascript', 'css', 'vite'],
    featured: false,

    cover: {
      src: '/projets/dev/portfolio/portfolio-homepage-crea-desktop.webp',
      mobileSrc: '/projets/dev/portfolio/portfolio-homepage-crea-mobile.webp',
      alt: 'Page d’accueil du portfolio : mosaïque de pictos CRÉA passée en orange au survol de la carte CRÉA, fragments de code bleus côté DEV',
      type: 'cover',
    },

    gallery: [
      {
        src: '/projets/dev/portfolio/portfolio-homepage-dev-desktop.webp',
        mobileSrc: '/projets/dev/portfolio/portfolio-homepage-dev-mobile.webp',
        alt: 'Page d’accueil du portfolio au survol de la carte DEV : moitié DEV sur fond sombre avec les pictos de code en vert',
        type: 'desktop',
      },
      {
        src: '/projets/dev/portfolio/portfolio-creative-page-desktop.webp',
        mobileSrc: '/projets/dev/portfolio/portfolio-creative-page-mobile.webp',
        alt: 'Page CRÉA du portfolio : accroche, sélecteur CRÉA / DEV et premiers projets de direction artistique',
        type: 'desktop',
      },
      {
        src: '/projets/dev/portfolio/portfolio-dev-page-desktop.webp',
        mobileSrc: '/projets/dev/portfolio/portfolio-dev-page-mobile.webp',
        alt: 'Page DEV du portfolio sur fond sombre : accroche, sélecteur CRÉA / DEV et premiers projets de développement web',
        type: 'desktop',
      },
      {
        src: '/projets/dev/portfolio/portfolio-project-nina-carducci-desktop.webp',
        mobileSrc: '/projets/dev/portfolio/portfolio-project-nina-carducci-mobile.webp',
        alt: 'Fiche projet DEV Nina Carducci dans le portfolio',
        type: 'desktop',
      },
      {
        src: '/projets/dev/portfolio/portfolio-project-lavie-desktop.webp',
        mobileSrc: '/projets/dev/portfolio/portfolio-project-lavie-mobile.webp',
        alt: 'Fiche projet CRÉA LaVIE dans le portfolio',
        type: 'desktop',
      },
    ],

    context: 'Ce portfolio constitue le projet final de ma formation Développeur Web OpenClassrooms. Le brief demandait de concevoir et publier un portfolio professionnel responsive permettant de présenter mes compétences et plusieurs projets réalisés pendant la formation. J’ai choisi d’aller plus loin en construisant une identité commune à mes deux métiers : directeur artistique et développeur web.',

    objectives: [
      'Présenter clairement mon parcours, mes compétences et mes projets de développement web.',
      'Mettre en valeur plusieurs projets réalisés pendant la formation OpenClassrooms.',
      'Réunir mes univers Direction Artistique et Développement Web dans un même site.',
      'Créer une expérience responsive adaptée au desktop, à la tablette et au mobile.',
      'Développer une architecture simple à maintenir et à enrichir.',
      'Travailler le référencement naturel, l’accessibilité et les performances.',
      'Mettre en ligne une version publique utilisable comme véritable portfolio professionnel.',
    ],

    architecture: [
      'Page d’accueil mosaïque (Canvas)',
      'Portfolio CRÉA',
      'Portfolio DEV',
      'Routes projets dynamiques',
      'Composants Astro réutilisables',
      'Données projets centralisées',
    ],

    architectureDescription: 'L’architecture repose sur Astro et trois espaces principaux : la page d’accueil à la racine, /creative pour mon travail de direction artistique et /dev pour mes projets de développement web. La page d’accueil est un composant Astro accompagné d’un module JavaScript autonome qui dessine et anime la mosaïque dans un canvas ; les deux cartes d’entrée restent de vrais liens HTML posés au-dessus. Les projets DEV sont centralisés dans un fichier de données TypeScript puis leurs fiches sont générées automatiquement par une route dynamique Astro avec getStaticPaths(). Les éléments communs du site sont isolés dans des composants réutilisables afin de faciliter leur maintenance.',

    features: [
      'Page d’accueil en écran partagé : CRÉA d’un côté, DEV de l’autre.',
      'Mosaïque d’environ 1 100 pictos sur ordinateur : outils Adobe, Figma et Illustrator côté CRÉA, fragments de code, balises et badges côté DEV.',
      'La souris écarte et mélange les pictos, qui reprennent ensuite doucement leur place.',
      'Sur mobile et tablette, les pictos vibrent et s’entrechoquent en ondes de choc ; un toucher déclenche sa propre onde.',
      'Survol de la carte CRÉA : les pictos passent en orange. Survol de la carte DEV : la moitié DEV prend le fond sombre des pages DEV et ses pictos passent en vert.',
      'Disposition adaptée à l’orientation : haut / bas en portrait, gauche / droite en paysage et sur ordinateur.',
      'Pages CRÉA et DEV visuellement distinctes mais cohérentes, avec un sélecteur pour passer de l’une à l’autre.',
      'Fiches projets DEV générées à partir de données centralisées.',
      'Navigation responsive.',
      'Gestion de prefers-reduced-motion.',
      'Métadonnées SEO et structure HTML sémantique.',
    ],

    challenge: 'Le principal défi était de concevoir une page d’accueil assez forte graphiquement pour représenter mon métier de directeur artistique sans sacrifier les exigences d’un projet de développement web : performances, responsive, accessibilité, référencement et maintenabilité. Il fallait placer plus d’un millier de pictos serrés sans qu’aucun ne se chevauche, les animer de façon fluide à la souris comme au doigt, et que l’ensemble apparaisse presque instantanément, y compris sur un téléphone modeste.',

    solution: 'J’ai choisi Astro afin de générer principalement du HTML statique et de limiter le JavaScript aux interactions nécessaires. La mosaïque est dessinée en Canvas 2D : chaque picto est pré-rendu une seule fois dans un atlas partagé, puis simplement copié à l’écran à chaque image. Le placement se fait en trois passages de grilles irrégulières, avec un test de collision entre rectangles orientés et une grille spatiale pour ne comparer que les voisins. Une petite simulation physique (répulsion du pointeur, frottement, collisions, retour à la position d’origine) anime les pictos, et la boucle d’animation s’arrête d’elle-même quand tout est au repos. Les projets sont centralisés dans des données TypeScript et les pages sont générées automatiquement afin de conserver une architecture cohérente et extensible.',

    performance: [
      'Génération statique des pages avec Astro.',
      'JavaScript limité aux interactions nécessitant réellement un comportement client.',
      'Pictos pré-rendus une seule fois dans un atlas partagé plutôt que dans des milliers de petits canvas.',
      'Mosaïque affichée en environ 0,2 s sur ordinateur et moins d’une seconde sur un téléphone d’entrée de gamme simulé, contre plusieurs secondes dans la première version.',
      'Boucle d’animation arrêtée au repos : aucun calcul lorsque rien ne bouge.',
      'Couleurs de survol préparées pendant les temps morts du navigateur pour éviter tout à-coup.',
      'Optimisation progressive des images et des ressources.',
    ],

    seo: [
      'Balises title et meta description.',
      'Structure HTML sémantique.',
      'URLs propres.',
      'Canonical.',
      'Sitemap XML.',
      'Descriptions textuelles des projets.',
      'Hiérarchie cohérente des titres.',
      'Contenu principal disponible indépendamment des effets visuels.',
    ],

    accessibility: [
      'Navigation basée sur de vrais liens HTML.',
      'Navigation clavier.',
      'États focus visibles.',
      'Canvas décoratif masqué aux lecteurs d’écran ; les cartes CRÉA et DEV portent l’information.',
      'Textes alternatifs associés aux images.',
      'Gestion de prefers-reduced-motion : mosaïque fixe, sans animation.',
      'Contrôle des contrastes avec des outils comme WAVE.',
    ],

    results: [
      'Un portfolio professionnel réunissant Direction Artistique et Développement Web dans une seule architecture.',
      'Une page d’accueil interactive adaptée aux différents types d’écrans, d’orientations et d’interactions.',
      'Un système de données permettant de créer et maintenir facilement les fiches projets DEV.',
      'Un site statique performant et adapté au référencement naturel.',
      'Une base évolutive pouvant accueillir progressivement de nouveaux projets et contenus.',
    ],

    improvements: [
      'Ajouter une CI GitHub exécutant automatiquement le build et les contrôles qualité.',
      'Ajouter des tests automatisés sur le placement et la physique de la mosaïque.',
      'Continuer les audits Lighthouse et WAVE.',
      'Poursuivre l’optimisation du poids des médias.',
      'Automatiser davantage la création des fiches projet.',
      'Continuer les tests responsive sur davantage d’appareils physiques.',
    ],
  },
  {
    // Fiche d'optimisation front-end du site de photographe Nina Carducci.
    slug: 'nina-carducci',
    openClassrooms: true,
    name: 'Nina Carducci',
    description: 'Optimisation SEO, performance et accessibilité d’un site web de photographe existant.',
    url: 'https://github.com/arnaudpiette/Nina-Carducci-Dev',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Lighthouse', 'Chrome DevTools', 'SEO', 'Accessibilité', 'Git'],
    filters: ['front-end', 'javascript', 'css'],
    featured: true,
    cover: { src: '/projets/dev/nina-carducci/cover.webp', alt: 'Page d’accueil du site de la photographe Nina Carducci', type: 'cover' },
    gallery: [
      { src: '/projets/dev/nina-carducci/detail-01.webp', alt: 'Galerie photographique du site Nina Carducci', type: 'desktop' },
      { src: '/projets/dev/nina-carducci/mobile-01.webp', alt: 'Site Nina Carducci en affichage mobile', type: 'mobile' },
    ],
    context: 'Nina Carducci est un site portfolio de photographe déjà existant. L’objectif du projet était d’en améliorer les performances, le référencement naturel et l’accessibilité sans reconstruire entièrement le site.',
    objectives: [
      'Analyser les performances du site existant.',
      'Optimiser les images et améliorer les temps de chargement.',
      'Renforcer le SEO technique et la structure sémantique.',
      'Améliorer l’accessibilité et corriger les problèmes détectés par les outils d’audit.',
      'Conserver le rendu et les fonctionnalités du site.',
    ],
    audit: ['Performance.', 'SEO.', 'Accessibilité.', 'Poids des ressources.', 'Chargement des images.', 'Structure HTML.', 'Métadonnées.'],
    performance: [
      'Optimisation des médias pour réduire leur poids et améliorer le chargement.',
      'Révision du chargement des images et des ressources.',
      'Réduction du travail inutile côté navigateur lors des optimisations ciblées.',
    ],
    seo: ['Title pertinent.', 'Meta description.', 'Structure sémantique.', 'Attributs alt.', 'Amélioration de la hiérarchie des contenus.'],
    accessibility: ['Navigation clavier.', 'Focus visible.', 'Attributs ARIA lorsque nécessaires.', 'Textes alternatifs.', 'Structure sémantique.', 'Amélioration du carousel et contrôle de l’interaction clavier.'],
    challenge: 'Améliorer significativement les performances et le référencement d’un site existant sans dégrader son rendu ni son expérience utilisateur. L’optimisation devait conserver l’identité visuelle, le contenu, les interactions, le fonctionnement du carousel et le responsive.',
    solution: 'La démarche repose sur un audit, l’identification des problèmes les plus coûteux, l’optimisation des assets, l’amélioration du HTML et des métadonnées, la correction de l’accessibilité, puis une nouvelle vérification avec Lighthouse et Chrome DevTools.',
    solutionSteps: ['Audit', 'Correction', 'Mesure', 'Nouvelle correction'],
    results: ['Le site a été allégé et optimisé afin d’améliorer son chargement, son référencement technique et son accessibilité, tout en conservant l’expérience et l’identité visuelle existantes.'],
    improvements: ['Poursuivre les tests sur plusieurs appareils et connexions.', 'Automatiser certains contrôles d’accessibilité.', 'Surveiller les Core Web Vitals en production.', 'Ajouter des tests de non-régression.', 'Poursuivre l’optimisation des ressources au fil des nouveaux contenus.'],
  },
  {
    slug: 'sophie-bluel', openClassrooms: true, name: 'Sophie Bluel', description: 'Portfolio d’architecte avec galerie dynamique et authentification.', url: 'https://github.com/arnaudpiette/Portfolio-architecte-sophie-bluel', stack: ['JavaScript', 'CSS', 'API'], filters: ['front-end', 'javascript', 'css'],
    cover: { src: '/projets/dev/sophie-bluel/cover.webp', alt: 'Galerie du portfolio d’architecte Sophie Bluel', type: 'cover' },
    gallery: [{ src: '/projets/dev/sophie-bluel/mobile-01.webp', alt: 'Portfolio Sophie Bluel en affichage mobile', type: 'mobile' }],
  },
  {
    // Projet OpenClassrooms de cadrage, sans application complète développée ni dépôt GitHub associé.
    slug: 'openclassrooms-project',
    openClassrooms: true,
    name: 'Menu Maker by Qwenta',
    description: 'Cadrage technique et gestion de projet d’une application web de création de menus pour restaurateurs.',
    stack: ['Gestion de projet', 'Kanban', 'Spécifications techniques'],
    filters: ['gestion-projet'],
    featured: true,
    cover: { src: '/projets/dev/qwenta/cover.webp', alt: 'Page d’accueil de Menu Maker by Qwenta', type: 'document' },
    gallery: [
      { src: '/projets/dev/qwenta/detail-01.webp', alt: 'Interface Qwenta de création de menu avec ajout de plats', type: 'desktop' },
      { src: '/projets/dev/qwenta/detail-02.webp', alt: 'Interface Qwenta de personnalisation typographique d’un menu', type: 'desktop' },
    ],
    projectType: 'Cadrage et gestion de projet',
    seoTitle: 'Menu Maker by Qwenta — Gestion de projet web — Arnaud Piette',
    context: 'Menu Maker est un projet de cadrage et de planification d’une application permettant à des restaurateurs de créer et gérer leurs menus en ligne. L’objectif n’était pas de développer l’application complète, mais de préparer sa réalisation en définissant les besoins, les fonctionnalités, les tâches, les choix techniques et l’organisation du projet.',
    objectives: [
      'Analyser le besoin client et le transformer en fonctionnalités.',
      'Rédiger les spécifications techniques et les user stories.',
      'Construire un Kanban et découper le développement en tâches.',
      'Définir les priorités, dépendances et estimations par story points.',
      'Proposer une architecture technique et organiser une veille technologique.',
    ],
    deliverables: ['Kanban technique.', 'Spécifications techniques.', 'Présentation destinée au client ou à l’interlocuteur projet.', 'Veille technologique.'],
    projectManagement: [
      'Kanban organisé autour de : À faire, En cours, À tester / Valider et Terminé.',
      'Cartes comprenant notamment user story, priorité, epic, story points, sous-tâches, critères de succès, spécifications techniques et dépendances.',
      'Story points utilisés pour estimer une complexité relative, et non une durée exacte.',
    ],
    managementTools: ['Notion / Kanban'],
    proposedStack: ['React', 'Vite', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Cloudinary', 'Puppeteer', 'Chromium', 'Brevo', 'GitHub Actions', 'Vercel', 'Render'],
    architectureFlow: ['React / Vite', 'API Node.js / Express', 'Prisma ORM', 'PostgreSQL'],
    architectureTitle: 'Flux d’architecture proposé',
    architectureDescription: 'Cette architecture est une proposition technique retenue pour l’implémentation future. Les services complémentaires prévus sont Cloudinary pour les images, Puppeteer avec Chromium pour l’export PDF, Brevo pour les e-mails transactionnels, GitHub Actions pour la CI, Vercel pour le front-end et Render pour l’API.',
    specifications: [
      { title: 'Catégories', description: 'Spécification prévue : POST /api/menus/:menuId/categories, PATCH /api/categories/:id et DELETE /api/categories/:id. Le modèle prévu est Menu 1 → N Category avec un champ position ; le contrôleur devait vérifier que le menu appartient à l’utilisateur authentifié avant modification.' },
      { title: 'Plats et images', description: 'Spécification prévue : Category 1 → N Dish, avec nom, prix, description et image. Le flux d’upload prévu était Multer, une limite de 2 Mo, Cloudinary puis l’enregistrement de l’URL dans PostgreSQL.' },
      { title: 'Export PDF', description: 'Fonctionnalité prévue : GET /api/menus/:id/export/pdf, route protégée. Le flux prévu était React → Express → Prisma → PostgreSQL → template HTML/CSS → Puppeteer / Chromium headless → PDF A4, avec les réponses Content-Type: application/pdf et Content-Disposition: attachment.' },
      { title: 'Déploiement', description: 'Scénario prévu : React / Vite sur Vercel, Node.js / Express sur Render, PostgreSQL avec Prisma, assets Cloudinary, e-mails Brevo et CI GitHub Actions. HTTPS devait être fourni par les plateformes et les variables sensibles placées en variables d’environnement.' },
    ],
    technologyWatch: ['OWASP pour suivre les évolutions de sécurité.', 'Prisma pour vérifier les choix liés à l’ORM et aux données.', 'Veille organisée pour comparer les solutions et anticiper la maintenance.'],
    challenge: 'Transformer un besoin fonctionnel en plan de développement suffisamment précis pour qu’une équipe puisse commencer l’implémentation. Cela implique de relier le besoin utilisateur aux user stories, aux tâches techniques, aux dépendances, à l’architecture et aux critères de validation.',
    solution: 'La solution repose sur un découpage fonctionnel, un Kanban, la priorisation, l’estimation relative, des spécifications détaillées, une architecture cohérente, l’identification des dépendances, des choix de services externes et une veille technologique.',
    results: ['Le projet aboutit à une feuille de route technique exploitable pour lancer le développement de Menu Maker, avec une vision claire des fonctionnalités, des dépendances, de l’architecture et des critères de validation.'],
    improvements: ['Implémenter l’application.', 'Confronter les estimations aux temps réels.', 'Compléter les tests.', 'Ajouter un environnement de staging.', 'Enrichir la documentation API.', 'Suivre les métriques de production.', 'Ajuster le backlog à partir des retours utilisateurs.'],
    resources: [
      { label: 'Consulter le Kanban et les spécifications sur Notion', href: 'https://app.notion.com/p/3c63fe5aa75980cd86a0c63b0f3247bc?v=3c63fe5aa759804f904e000c9378247d&source=copy_link' },
      { label: 'Télécharger les spécifications techniques (PDF)', href: '/documents/qwenta/Piette_Arnaud_1_specifications_techniques_08-2026.pdf', download: true },
      { label: 'Télécharger la veille Inoreader (PDF)', href: '/documents/qwenta/Piette_Arnaud_3_veille_Inoreader_082026.pdf', download: true },
      { label: 'Télécharger la présentation du projet (PDF)', href: '/documents/qwenta/Piette_Arnaud_4_presentation_08-2026.pdf', download: true },
    ],
  },
] satisfies DevProject[]).sort((firstProject, secondProject) => {
  // Maintient l'ordre éditorial défini pour la grille DEV et les routes générées.
  // Projets réels d'abord (produit personnel, site client en production), puis projets de formation.
  const displayOrder = ['venere', 'call-of-light', 'noon', 'la-cartonancienne', 'convertsseur', 'dev-web-livres', 'kasa', 'nina-carducci', 'openclassrooms-project', 'portfolio', 'sophie-bluel'];
  return displayOrder.indexOf(firstProject.slug) - displayOrder.indexOf(secondProject.slug);
});
