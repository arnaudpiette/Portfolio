# Revue UX / UI et fonctionnalités — décembre 2026

Objectif : te présenter clairement et sous ton meilleur jour, en mobile d'abord, en mettant en
avant les projets qui comptent. Revue faite sur le code (`src/`) et sur des captures iPhone 14 Pro
et desktop 1440 px du serveur de développement.

## Fait dans cette branche

| Sujet | Avant | Après |
|---|---|---|
| Landing mobile | Trois cartes translucides recouvrent la photo ; image recadrée au quart et floue (canvas plafonné à 1,25×) ; lavis violet terne | Composition éditoriale : identité en haut, scène animée entière et nette (2×), CRÉA / DEV en lignes typographiques géantes numérotées, noir sur gris studio, couleur d'univers au toucher, entrée animée en cascade (désactivée si réduction des mouvements) |
| Cartes DEV sur mobile | Image seule ; 1er toucher = afficher le nom, 2e toucher = ouvrir | Légende permanente : technologies, nom, résumé, « Voir le projet » ; un seul toucher |
| Cartes DEV sur desktop | Survol : technologies + nom | Survol : + résumé du projet |
| Ordre des projets DEV | Noon, Smokonomy, Kasa… | Noon, La Cartonancienne, Smokonomy, Mon Vieux Grimoire, Kasa… (projets réels d'abord) |
| Fiche Noon | Intégrations « en préparation » | Connecteurs MCP, Mode DEV, tests et état réel (Internal Alpha) |
| La Cartonancienne | Absente | Fiche complète, captures du site en ligne, liens site + GitHub en fin de fiche |
| Gabarit de fiche | Pas de lien vers un site en production | Champ `siteUrl` : « Visiter le site » en bouton principal |

## Priorité 1 — ce qui change la perception en 10 secondes

1. **Dire qui tu es et ce que tu cherches.** Ni la landing ni /dev ne disent ce que tu proposes
   (poste ? freelance ? disponibilité ?). Ajoute une phrase d'accroche et un appel à l'action
   « Me contacter » visible sans ouvrir de panneau. Le contact est aujourd'hui caché derrière
   une icône d'enveloppe.
2. **Une ligne de preuves sous le hero DEV** : « 20 ans de direction artistique · un site client en
   production · un assistant IA local-first en développement ». C'est ta différence : un DA qui code.
3. **Lien CV et LinkedIn.** Le `sameAs` du JSON-LD ne contient que GitHub, et aucun CV n'est
   téléchargeable. Un recruteur le cherche en premier.
4. **Accès direct aux projets phares depuis la landing.** Sur mobile, après CRÉA / DEV, rien
   n'invite à découvrir Noon ou La Cartonancienne. Piste : un bandeau « À la une » sous la ligne
   DEV, ou faire de la landing une page qui défile vers trois projets.

## Priorité 2 — UX mobile

5. **En-tête des pages CRÉA / DEV** : sur iPhone, icônes + nom + slogan + sélecteur occupent tout
   le premier écran ; le premier projet commence à mi-hauteur. Compacter l'en-tête en barre fixe
   fine au défilement ferait gagner un écran.
6. **Bouton son** très visible (blanc plein) alors que c'est la fonction la moins utile. Le passer
   en contour, comme les autres icônes.
7. **Filtres DEV** : 11 filtres en grille de 3 sur mobile, dont plusieurs redondants (Front-end /
   Javascript / CSS, Node / Express). Garder 5 filtres (Tous, Front-end, Back-end, IA, Gestion de
   projet) en défilement horizontal.
8. **Fiches DEV très longues** (La Cartonancienne fait environ 7 écrans). Ajouter en haut un résumé
   en trois points (rôle, stack, résultat) et une ancre « Aller aux liens », et rendre les sections
   techniques repliables.
9. **Recadrage des vignettes** : la vignette 4:3 de La Cartonancienne coupe le logo. Prévoir des
   `cardCover` recadrées pour chaque projet.

## Priorité 3 — qualité, confiance, performance

10. **Adresse e-mail en clair dans le HTML** (`ContactForm.astro`, action FormSubmit) : elle est
    lisible par les robots de spam. Utiliser l'identifiant aléatoire que FormSubmit fournit, ou une
    route serveur Resend (tu l'utilises déjà pour La Cartonancienne).
11. **Musique** : `public/sounds/Hot Butter Popcorn.mp3` semble être un morceau commercial.
    Vérifie les droits ou remplace-le par une musique libre ; 6,9 Mo de sons au total.
12. **Poids** : `public/` pèse 69 Mo et `dist/` 82 Mo, dont des dossiers de séquence hero non
    utilisés (`hero-sequence-37` 9 Mo, `hero_sequence_ready` 2,4 Mo). Les retirer allège le
    déploiement.
13. **Contraste de la landing desktop** : CRÉA / DEV en blanc sur fond gris clair est faible
    (illisible pour une partie des visiteurs). Ajouter le voile sombre en bas, comme le dégradé latéral.
14. **Une CI GitHub** (build + `astro check` + liens morts) : c'est déjà dans tes améliorations du
    projet Portfolio. `@astrojs/check` n'est pas installé.
15. **Image Open Graph dédiée** (1200 × 630) pour la landing et pour chaque fiche, au lieu de
    réutiliser une couverture.

## Fonctionnalités qui te mettraient en valeur

- **Page « Noon » vitrine** : une courte vidéo de 30 s de Noon (voix, mémoire, connecteurs) vaut plus
  que la fiche texte actuelle, très riche mais très longue.
- **Section « Avant / après »** pour Nina Carducci (scores Lighthouse) : les chiffres parlent.
- **Version anglaise** des fiches phares si tu vises des clients hors de France.
