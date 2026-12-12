# Développement SEO local — Blondel Jardin

**12 décembre 2026 — changements dans l’aperçu, non publiés automatiquement.**

## Résultat

Création de cinq pages de prestations, trois pages locales et trois articles, avec deux rubriques pour les retrouver. L’identité vert forêt/beige, les polices et les pages existantes sont conservées. Aucun contenu existant n’a été supprimé. Le formulaire de devis, l’administration, l’assistant IA et les protections ne sont pas modifiés.

## Pages créées et URLs

Les adresses ci-dessous seront disponibles sur le domaine public **après la prochaine publication validée par le propriétaire**.

### Prestations

| Page | URL |
|---|---|
| Nos prestations | https://blondeljardin.com/prestations |
| Tonte de pelouse | https://blondeljardin.com/prestations/tonte-pelouse |
| Taille de haies | https://blondeljardin.com/prestations/taille-haies |
| Débroussaillage | https://blondeljardin.com/prestations/debroussaillage |
| Entretien de jardin | https://blondeljardin.com/prestations/entretien-jardin |
| Plantation | https://blondeljardin.com/prestations/plantation |

Chaque prestation présente son contenu propre, les travaux proposés, les bénéfices, une photo de chantier réelle, les réalisations correspondantes lorsqu’elles existent, la zone desservie, les questions, les prestations complémentaires et les liens de devis.

### Communes

| Page | URL |
|---|---|
| Jardinier à Valenciennes | https://blondeljardin.com/jardinier-valenciennes |
| Jardinier à Hérin | https://blondeljardin.com/jardinier-herin |
| Jardinier à Denain | https://blondeljardin.com/jardinier-denain |

**Aucune page pour les cinq autres communes évoquées n’a été créée.** Elles attendent la validation de la qualité de ces trois premières pages.

Les textes distinguent la remise en état à Valenciennes, les haies et arbustes suivis à Hérin, et la préparation d’une intervention depuis Hérin vers Denain. Aucune agence locale n’est inventée. Les modalités et les limites d’accès sont précisées sans prétendre que tous les jardins d’une commune ont les mêmes besoins.

### Conseils

| Page | URL |
|---|---|
| Conseils jardinage | https://blondeljardin.com/conseils |
| Quand tailler une haie de laurier ? | https://blondeljardin.com/conseils/quand-tailler-haie-laurier |
| Quand scarifier sa pelouse ? | https://blondeljardin.com/conseils/quand-scarifier-pelouse |
| Quand effectuer la première tonte de l’année ? | https://blondeljardin.com/conseils/premiere-tonte-annee |

Les articles répondent dès l’introduction, puis détaillent les conditions, les erreurs à éviter et les précautions adaptées au Nord. Ils citent la RHS et, pour les haies, la LPO. Ils renvoient à la prestation correspondante et aux autres conseils.

## Questions réelles du propriétaire intégrées

- Repos végétatif : une absence de feuilles ne signifie pas forcément qu’une plante est morte.
- Identification d’un végétal et choix de son entretien.
- Taille forte : la repousse dépend de l’espèce, de son état et du suivi ; aucune garantie générale.
- Végétal mort ou partiellement vivant : indices à vérifier et limites du diagnostic.
- Mousse de la pelouse : rechercher les causes avant de scarifier.
- Mauvaises herbes : limiter leur retour, sans promesse de disparition définitive.

Les autres questions pratiques complètent ces thèmes, sans les attribuer à des personnes ni fabriquer de témoignages.

## Photos et réalisations

- Photos réelles déjà publiques : tonte à Bersée, taille de haie à Hérin, débroussaillage à Valenciennes et aménagement à Prouvy.
- Les mêmes photos sont converties en WebP avec deux tailles et un recadrage de partage 1200 × 630. Aucun visuel généré, aucune modification de l’album administré.
- Les légendes donnent le lieu réel du chantier : une photo utilisée sur la page Denain n’est pas présentée comme une réalisation à Denain.
- Les réalisations sont lues avec la Query publique existante, puis filtrées par prestation ou **commune exacte normalisée**.
- À Valenciennes : un projet enregistré correspondait au contrôle ; à Hérin : deux ; à Denain : aucun. La page Denain propose donc la galerie générale sans faux exemple local.
- Les boutons des réalisations ouvrent la fenêtre existante, limitée au projet sélectionné.

## Maillage interne

- L’accueil conserve tous ses blocs et gagne deux liens sobres : « Toutes nos prestations » et « Tous les conseils jardinage ».
- Le pied de page propose « Nos prestations » et « Conseils jardinage », sur téléphone et ordinateur. Le menu principal n’est pas surchargé.
- Les rubriques renvoient aux pages détaillées ; les prestations renvoient aux communes, aux réalisations, au devis et aux prestations complémentaires.
- Les pages locales renvoient aux prestations, à la galerie réelle et au simulateur existant sur l’accueil.
- Les articles renvoient à la prestation correspondante et aux autres articles.
- Les 16 destinations publiques ont au moins un lien depuis une autre page ; aucun lien interne mort ni page orpheline observé.

## Référencement et architecture

- Routes explicites pour chaque adresse, avec une page distincte et son propre H1, Title, description, Open Graph et canonique.
- Les rubriques parentes rendent les pages enfants sans dupliquer le contenu.
- LocalBusiness existant conservé : **un seul schéma d’établissement dans chaque HTML reçu**.
- Schéma Service sur chaque prestation ; BreadcrumbList sur les nouvelles pages ; Article sur les trois conseils.
- Les articles utilisent Blondel Jardin comme auteur/éditeur, sans prénom du gérant ni date inventée.
- Les images Open Graph et Twitter désignent la même photo que la page, dans un format de partage adapté.
- Le sitemap dynamique existant inclut désormais les **16 pages publiques**, sans nouvelle implémentation du sitemap et sans dates `lastmod` artificielles.
- `robots.txt`, les exclusions des pages privées et les règles de sécurité sont inchangés.

## Fichiers modifiés ou créés

### Données et présentation

- `src/lib/editorial-content.ts` : contenus distincts des cinq prestations, trois communes et trois conseils ; références photographiques et filtres de réalisations.
- `src/lib/editorial-seo.ts` : métadonnées propres aux pages et schémas Service/Article/BreadcrumbList, en réutilisant les informations de `src/lib/seo.ts`.
- `src/lib/seo.ts` : fil d’Ariane étendu aux nouvelles pages et rubriques, sans modifier l’établissement.
- `src/components/editorial-pages.tsx` : présentation partagée, photos, questions, liens et réalisations réelles ; aucune logique de devis ni d’administration ajoutée.
- `src/routes/index.tsx` : deux liens internes supplémentaires, sans suppression de contenu.
- `src/components/site-layout.tsx` : deux liens discrets au pied de page.

### Routes

- `src/routes/prestations.tsx` et `prestations.index.tsx`.
- `src/routes/prestations.tonte-pelouse.tsx`.
- `src/routes/prestations.taille-haies.tsx`.
- `src/routes/prestations.debroussaillage.tsx`.
- `src/routes/prestations.entretien-jardin.tsx`.
- `src/routes/prestations.plantation.tsx`.
- `src/routes/jardinier-valenciennes.tsx`.
- `src/routes/jardinier-herin.tsx`.
- `src/routes/jardinier-denain.tsx`.
- `src/routes/conseils.tsx` et `conseils.index.tsx`.
- `src/routes/conseils.quand-tailler-haie-laurier.tsx`.
- `src/routes/conseils.quand-scarifier-pelouse.tsx`.
- `src/routes/conseils.premiere-tonte-annee.tsx`.
- `src/routeTree.gen.ts` : mis à jour automatiquement par le routage, pas rédigé manuellement.

### Médias, tests et suivi

- 12 pointeurs `src/assets/chantier-*.webp.asset.json` : deux tailles et une image de partage pour chacun des quatre chantiers.
- `src/lib/editorial-content.test.ts` : communes autorisées, filtres exacts, absence de nouvel établissement et d’auteur/date inventés.
- `src/lib/sitemap.test.ts` : inventaire des 16 pages publiques et maintien des exclusions.
- `AGENTS.md` : règles techniques de réutilisation des contenus, des routes et de la galerie.
- `roadmap.md` : suivi de cette intervention.
- `SEO-LOCAL-REPORT.md` : ce rapport.

## Vérifications réalisées

- **66 tests réussis dans 18 fichiers**, y compris les fonctions existantes du site.
- Vérification du HTML **sans JavaScript** des 13 nouvelles pages : HTTP 200, un H1, un Title et une canonique propres, descriptions uniques, indexabilité et schémas présents.
- Sitemap HTTP 200, XML valide, 16 URLs publiques, sans pages administratives ou dates inventées.
- Toutes les destinations internes vérifiées : pas de lien vers une page inexistante, aucune des autres communes créée par anticipation.
- Parcours dans Chromium sur **393 × 706** et **1280 × 1800** : photos chargées, FAQ ouvrable, projets réels et fenêtre, devis accessible, aucun débordement horizontal ni erreur de page.
- Navigation depuis l’accueil vers Prestations, puis vers les pages détaillées ; retour à Contact ; simulateur à 200 € accessible depuis la page Hérin.
- Pages Projets, Contact, Accueil et connexion Admin conservées. Aucun faux devis envoyé.
- Les vérifications automatiques du projet ont indiqué **build OK** après la génération des routes. Aucune commande manuelle de compilation de production n’a été exécutée : elle reste celle de la plateforme lors de la publication validée.

## Sources et limites

- RHS : [taille des haies](https://www.rhs.org.uk/plants/types/hedges/pruning-hedges), [arbustes persistants](https://www.rhs.org.uk/plants/types/shrubs/evergreen-pruning-guide), [entretien d’automne](https://www.rhs.org.uk/lawns/autumn-care), [mousse](https://www.rhs.org.uk/advice/profile?pID=422), [tonte](https://www.rhs.org.uk/lawns/how-to-mow-a-lawn), [guide de tonte](https://www.rhs.org.uk/lawns/mowing), [travaux de mars](https://www.rhs.org.uk/advice/in-month/march/lawns).
- LPO : [nidification et taille des haies](https://www.lpo.fr/decouvrir-la-nature/conseils-biodiversite/conseils-biodiversite/accueillir-la-faune-sauvage/les-oiseaux-font-leur-nid-ne-taillez-pas-les-haies-n-elaguez-pas-les-arbres).
- Les pages RHS ont été consultées via les résultats de recherche ; leur téléchargement direct depuis l’environnement a été refusé (HTTP 403). Les références restent visibles dans les articles.
- Semrush France a fourni une indication de demande pour « jardinier valenciennes » (110 recherches/mois) et « quand scarifier pelouse » (1 000/mois). Ces estimations nationales ne garantissent ni le trafic local ni le classement du site ; les thèmes proviennent d’abord de la demande du propriétaire.

### À valider après cette livraison

1. Relire les trois premières pages locales avant de développer les autres communes.
2. Valider les textes et les photos, puis publier : **les changements ne sont pas encore en ligne sur le domaine public**.
3. Contrôler ensuite les pages publiées avec PageSpeed et Google Search Console si souhaité. Aucune vérification de classement ou d’indexation Google n’est revendiquée ici.
4. Ajouter de futurs articles uniquement avec un sujet et un contenu utiles, sans création automatique en volume.

Aucun blocage technique n’a été observé dans les parcours contrôlés. L’absence de projet enregistré à Denain est respectée, pas compensée par un exemple inventé.