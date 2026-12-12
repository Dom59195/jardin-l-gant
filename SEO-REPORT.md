# Rapport d’optimisation SEO technique — Blondel Jardin

**Date : 12 décembre 2026**  
**Domaine conservé : https://blondeljardin.com**  
**Périmètre : Accueil, Projets, Contact ; vérification de l’exclusion de l’administration.**

## Résultat

Optimisation appliquée au projet existant, sans refonte, sans nouvelle page et sans modification des demandes de devis, du fonctionnement de l’admin, de l’assistant IA ou des protections. Les titres visibles et la disposition des pages sont conservés. Les mêmes photos sont utilisées, avec des versions plus légères ; les photos et vidéos enregistrées dans les projets ne sont pas modifiées.

**Les changements atteindront le site public à la prochaine publication.** Les vérifications ci-dessous portent sur la version du projet dans l’aperçu local, pas sur une nouvelle version déjà publiée.

## 1. Audit avant intervention

### Déjà correct, donc conservé

- Les trois pages publiques retournent HTTP 200 et leur contenu principal apparaît dans le HTML, sans exécuter JavaScript. La galerie contient les 12 projets réellement enregistrés au moment du contrôle.
- Chaque page publique possède un seul H1, un titre et une description propres, avec des H2/H3 correctement organisés. Aucun changement des titres visibles n’était nécessaire.
- L’accueil possède déjà une URL canonique, des balises Open Graph, une image de partage et les données WebSite « Blondel Jardin ».
- Le sitemap dynamique existe déjà et contient uniquement `/`, `/contact` et `/projets`, sur le domaine public.
- L’administration et les routes techniques sont exclues du sitemap ; `/admin` porte `noindex, nofollow`.
- Le sitemap ne contient aucune date `lastmod` inventée.
- `robots.txt` autorise les robots et référence le bon sitemap. Aucun bloc n’a été supprimé ni recréé.
- Outfit et Figtree sont centralisées et chargées avec `display=swap`, avec préconnexion aux serveurs de polices.
- Les avis s’arrêtent hors écran ; le pixel Meta respecte le consentement ; le panneau IA n’est chargé qu’à l’ouverture ; les projets utilisent leur cache public partagé.

### Points corrigés

- Absence de canonique et d’`og:url` propres aux pages Projets et Contact.
- Description de secours trop courte : « Jardinier paysagiste ».
- Absence de données structurées LocalBusiness, Service et BreadcrumbList.
- Photos fixes et logos trop lourds pour certaines tailles d’affichage ; absence de versions adaptées à la largeur et à la densité de l’écran.
- Priorité de chargement de la grande photo d’accueil non explicitée.
- Dimensions manquantes sur plusieurs images ; dimensions inexactes sur les logos SAP/crédit.
- Texte alternatif de la photo d’accueil pouvant laisser croire qu’il s’agit d’un chantier Blondel Jardin, alors que sa source était une photo illustrative.

Les anciens résultats de l’audit SEO étaient datés du 19 novembre et donc obsolètes. Un nouveau contrôle des fondations a été lancé avant les corrections : ses neuf vérifications sont passées. Ces vérifications ne constituent pas un contrôle du classement ou de l’indexation dans Google.

## 2. Corrections réalisées

### Balises et URLs

| Page | Titre SEO | URL canonique et Open Graph |
|---|---|---|
| Accueil | Blondel Jardin \| Jardinier paysagiste à Valenciennes | https://blondeljardin.com/ |
| Projets | Réalisations de jardins à Valenciennes \| Blondel Jardin | https://blondeljardin.com/projets |
| Contact | Contact et devis jardin à Valenciennes \| Blondel Jardin | https://blondeljardin.com/contact |

Les descriptions et balises de partage restent distinctes. Les catégories de projets conservent leur filtre partageable, mais leur canonique désigne `/projets` pour ne pas multiplier les copies indexables de la même galerie. Aucune canonique n’a été ajoutée au niveau commun du site, ce qui évite les doublons.

La description de secours mentionne désormais l’entretien et l’aménagement de jardins à Hérin et dans le Valenciennois. L’alerte existante `agent_metadata:metadata_quality` a été marquée corrigée, dans l’attente de la vérification du prochain audit ; cela n’équivaut pas à un verdict « passing » du scanner.

### Données structurées

- **LocalBusiness** : nom Blondel Jardin, domaine public, téléphone 07 83 55 19 69, adresse 38 rue Auguste Caron, 59195 Hérin, SIREN 987 914 991, horaires confirmés et comptes Instagram/TikTok existants.
- **Service** : entretien de jardin, taille de haies et arbustes, aménagement/plantation. Chaque prestation pointe vers le même établissement.
- **BreadcrumbList** : parcours Accueil → Projets et Accueil → Contact, sans ajouter de bandeau visible.
- **WebSite** : données déjà présentes conservées.

Aucun avis, aucune note, aucun prix, aucune certification ni aucune date de modification n’a été inventé. Aucun schéma Article n’a été ajouté : il n’existe pas encore de page d’article. Il devra accompagner les futurs articles réels, avec leurs propres informations.

### Photos et logos

- Versions WebP des mêmes images, hébergées dans les assets du projet, sans liens d’images dépendant d’Unsplash sur l’accueil.
- `srcset` et `sizes` pour laisser le navigateur choisir la taille selon la largeur et la densité de l’écran.
- Préchargement de la seule grande photo d’accueil, avec les mêmes tailles que l’image affichée, `loading="eager"` et priorité haute.
- Chargement différé conservé pour les photos plus bas dans la page, les logos secondaires et les miniatures.
- Dimensions et décodage asynchrone ajoutés aux images concernées ; cadres existants conservés.
- Photo illustrative d’accueil décrite sans fausse attribution à un chantier de l’entreprise ; photo agrandie de projet décrite avec le titre, le numéro et le lieu du projet.
- Image de partage : même photo d’accueil, recadrée en 1200 × 630, environ 246 ko ; URL absolue sur le domaine public et identique pour Open Graph et Twitter.

Exemples de poids, mesurés sur les fichiers :

| Image | Avant | Après |
|---|---:|---:|
| Logo du menu | 65,7 ko | 6,0 ko |
| Logo du pied de page | 80,9 ko | 19,2 ko |
| Logo Services à la personne | 866,4 ko | 25,8 ko |
| Photo d’accueil | 480,3 ko pour la source téléchargée | 48,5 ko / 206,1 ko / 361,5 ko selon la taille choisie |
| Photo de la section entretien | 766,0 ko | 110,9 ko ou 401,0 ko |
| Photo taille de haies | 261,3 ko | 135,0 ko ou 234,7 ko |

Les choix du navigateur varient avec l’écran : sur un téléphone à densité 3, il a retenu la photo d’accueil de 1548 px, pas la petite version de 480 px. Les images avant/après étaient déjà du WebP malgré leur extension `.png` : les originaux sont conservés pour les grands écrans, avec une version réduite supplémentaire. Aucun réencodage automatique des albums administrés n’a été introduit.

## 3. Fichiers modifiés

| Fichier | Modification |
|---|---|
| `src/lib/seo.ts` — nouveau | Informations publiques confirmées et schémas LocalBusiness, Service, BreadcrumbList. |
| `src/lib/seo.test.ts` — nouveau | Tests des coordonnées, horaires, liens entre prestations et établissement, URLs du fil d’Ariane. |
| `src/routes/__root.tsx` | Description et titre de secours enrichis ; LocalBusiness commun. |
| `src/routes/index.tsx` | Photos fixes WebP adaptées à l’écran, priorité/préchargement de la photo principale, même photo pour le partage, données Service. |
| `src/routes/projets.tsx` | Titre SEO localisé, canonique, `og:url`, BreadcrumbList ; filtres et galerie conservés. |
| `src/routes/contact.tsx` | Titre et description localisés, canonique, `og:url`, BreadcrumbList ; formulaire inchangé. |
| `src/components/site-layout.tsx` | Versions légères des logos existants et chargement différé du logo secondaire. |
| `src/components/logos-services-personne.tsx` | Logos WebP transparents et dimensions cohérentes avec leurs proportions. |
| `src/components/avant-apres.tsx` | Version réduite des photos, tailles adaptées et dimensions, sans modifier le glissement. |
| `src/components/lightbox-projets.tsx` | Dimensions, décodage, texte alternatif de la photo principale et chargement différé des miniatures. |
| `src/assets/*.webp.asset.json` — 16 nouveaux fichiers | Pointeurs des photos, logos et image de partage optimisés ; pas de fichiers bruts ajoutés. |
| `AGENTS.md` | Règles techniques pour les données structurées et les photos adaptées aux écrans. |
| `roadmap.md` | Suivi des trois tâches de cet audit. |
| `SEO-REPORT.md` — nouveau | Ce rapport. |

Les 16 pointeurs ajoutés concernent : `accueil-480`, `accueil-960`, `accueil-1548`, `accueil-partage`, `entretien-640`, `entretien-1280`, `haies-640`, `haies-1024`, `contact-jardin-640`, `contact-jardin-1024`, `jardin-avant-640`, `jardin-apres-640`, `logo-menu-160`, `logo-blondel-192`, `logo-sap-384`, `logo-credit-384`.

**Fichiers vérifiés sans modification nécessaire :** `src/lib/sitemap.ts`, `src/routes/sitemap[.]xml.ts`, `public/robots.txt`, les exclusions de l’admin, les polices et les protections liées au consentement.

## 4. Vérifications finales

- **61 tests réussis, dans 17 fichiers** : référencement, sitemap, routage, communes, devis, crédit d’impôt, projets, médias, comparateur et assistant.
- Dernier contrôle automatique de compilation : **build OK**.
- HTML reçu sans JavaScript : une seule balise Title, une seule canonique, un H1 et un élément `main` sur chaque page publique ; descriptions, Open Graph et schémas présents.
- JSON-LD parsable, mêmes identifiants d’établissement et données confirmées ; pas de note ou d’avis inventés. Pas de validation externe Google Rich Results effectuée.
- Sitemap HTTP 200, XML valide, trois URLs publiques, aucune URL privée, aucun `lastmod` artificiel ; `robots.txt` HTTP 200 et accessible.
- `/admin` reste non indexable ; une URL inexistante renvoie HTTP 404.
- Contrôles sur **393 × 706 (densité 3)**, **820 × 1180 (densité 2)** et **1280 × 1800** : pas de débordement horizontal ni d’erreur de page.
- Parcours réels vérifiés : photos chargées, comparateur au clavier, calculateur à 200 €, ouverture de la FAQ, ouverture/fermeture de l’assistant et retour du focus, projets réellement chargés, filtre, fenêtre de projet, formulaire Contact et validation des champs.
- Aucun appel au pixel Facebook observé après refus du consentement.
- Aucun faux devis envoyé ; le formulaire rempli a été laissé sans soumission réelle.

### Mesures mobiles locales

Trois chargements dans Chromium, écran 393 × 706, densité 3, sans limitation artificielle du réseau ou du processeur :

| Mesure | Résultat |
|---|---:|
| LCP observé | 844 / 868 / 868 ms |
| LCP médian | 868 ms |
| CLS observé | 0 |
| Durée maximale d’événement d’interaction relevée dans ces essais | 24 ms |

Ce sont des mesures de laboratoire dans l’aperçu de développement. **Elles ne sont pas un score PageSpeed, un INP terrain, une mesure CrUX ni une garantie pour tous les visiteurs.** Le test initial avait observé un LCP de 1412 ms, mais il n’était pas strictement identique en densité d’écran : aucun pourcentage d’amélioration n’est déduit de cette comparaison.

## 5. À faire ou à confirmer après publication

1. **Publier la nouvelle version** pour que les balises, les images et les données structurées arrivent sur `blondeljardin.com`.
2. Refaire un contrôle PageSpeed mobile sur la version publiée et suivre les mesures des vrais visiteurs. Les fichiers JavaScript/CSS du serveur de développement ne permettent pas de conclure sur le poids final de production.
3. Vérifier l’indexation et le sitemap dans Google Search Console si souhaité. Aucune donnée Search Console actuelle n’a été consultée : ce rapport ne confirme ni indexation, ni positions, ni augmentation de trafic.
4. Tester les liens partagés une fois la version publiée. Les plateformes peuvent conserver leur dernière lecture jusqu’à leur prochain passage ; aucune cause de cache ne peut être retenue avant la publication.
5. Lors de la création de futurs articles, prévoir une vraie page, ses métadonnées propres et le schéma Article avec auteur/date/contenu réels.

Les protections existantes et les règles d’accès sont inchangées. Les appels IA et leurs secrets restent côté serveur. Les éventuels problèmes externes de réception d’e-mails ou de compte publicitaire ne font pas partie de cette intervention et n’ont pas été modifiés.