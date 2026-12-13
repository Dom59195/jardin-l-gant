# Diagnostic avant modification — Blondel Jardin

Audit du 13 décembre 2026, portant sur le code, le HTML sans JavaScript, le site publié et l’aperçu. Aucune fonctionnalité ni aucun contenu du site n’a été modifié pour cet audit.

## Résultat principal

Les fondations SEO sont déjà en place. La priorité n’est pas de les refaire, mais de rendre les conseils administrables, d’améliorer les informations propres aux photos et de permettre un suivi SEO honnête dans l’administration.

## Contrôles confirmés

- Les 16 pages publiques du sitemap répondent en HTTP 200 sur l’aperçu et sur https://blondeljardin.com.
- Les 16 titres et les 16 descriptions sont uniques ; chaque page possède un seul H1 et une seule canonique vers son adresse publique.
- Titres Open Graph, descriptions et URL de partage sont présents. Aucun noindex involontaire n’a été trouvé sur ces pages.
- Les données JSON-LD sont lisibles et syntaxiquement valides : LocalBusiness partagé, WebSite sur l’accueil, Service sur les cinq prestations, Article sur les trois conseils et BreadcrumbList sur les pages secondaires. Pas de faux AggregateRating dans le module SEO consulté. Cette vérification n’est pas une validation des résultats enrichis par Google.
- Le sitemap contient 16 adresses publiques uniques, sans admin ni ancienne adresse de plantation. Aucun lastmod artificiel n’est produit.
- robots.txt autorise les robots et indique le sitemap du domaine principal.
- /admin porte noindex, nofollow ; l’accès visuel sans session présente la connexion.
- /prestations/plantation renvoie réellement une redirection 301 vers /prestations/plantation-amenagement.
- Une adresse inexistante renvoie réellement HTTP 404. Son message est encore en anglais.
- Tous les liens internes présents dans le HTML des pages publiques auditées renvoient vers une page de l’inventaire contrôlé.
- Aucun saut H1/H2/H3 n’a été relevé dans ce HTML. Toutes les images y ont un attribut ALT et des dimensions déclarées.
- Les cinq prestations, les trois pages locales (Valenciennes, Hérin, Denain), la rubrique Conseils et trois articles existent déjà. Les galeries sont reliées aux prestations et filtrées par commune exacte.

## Manques et améliorations à réaliser

### 1. Conseils administrables — priorité fonctionnelle

Les trois articles sont actuellement définis dans le code. L’administration gère les projets et les demandes de devis, pas les articles.

Prévoir une gestion simple des brouillons et de la publication : titre, adresse personnalisée, image, ALT, introduction, sections H2/H3, date réelle, description SEO et liens vers les prestations. Conserver les trois adresses existantes. Une date historique ne doit pas être inventée.

Le document demande six premiers sujets. La première tonte est déjà couverte ; la taille du laurier ne couvre pas encore une synthèse de toutes les haies dans le Nord. Préparer les autres contenus avec sources françaises et relecture, sans les publier automatiquement.

### 2. Suivi SEO dans l’administration

Aucun écran ne permet actuellement de consulter ou modifier les métadonnées des pages. Ajouter une rubrique discrète, sans faux score ni chiffre Google : adresse, titre, description, décision d’indexabilité, canonique, H1 et date réellement connue. Distinguer une décision configurée d’un contrôle du HTML et de l’indexation réelle par Google.

Les modifications des pages et articles devront être sauvegardées et protégées par le rôle administrateur existant. Les champs nécessaires seront ajoutés sans dupliquer les réalisations.

### 3. Photos des réalisations

Les ALT publics sont construits à partir du titre, du type et de la commune. Ils ne sont pas personnalisables pour chaque photo. L’album ne distingue pas explicitement « avant » et « après ».

Permettre de décrire une photo et de préciser son état quand c’est utile, tout en conservant les albums, vidéos sans son, couvertures et réorganisation existants. Ne pas fabriquer des images avant/après ni modifier les lieux ou prestations sans information réelle.

Les photos éditoriales fixes sont déjà en WebP avec tailles adaptées. Les couvertures et albums envoyés dans l’admin restent des URL d’originaux ; vérifier leur poids réel avant de décider d’un traitement supplémentaire. Les dimensions réservées dans l’affichage ne prouvent pas celles des fichiers source.

### 4. Contenu local et navigation

Les trois pages locales ont des textes principaux distincts. La réutilisation de boutons et blocs communs n’établit pas un contenu dupliqué. Aucune raison technique confirmée ne justifie de réécrire toutes les prestations ou leurs balises.

Les communes citées dans votre document peuvent servir à renforcer une présentation sobre du secteur. Ne créer une nouvelle page locale que lorsqu’un contenu utile et réellement spécifique peut être fourni. Ne pas créer huit copies des pages existantes.

Les liens de rubrique utilisent notamment « Découvrir ». Les rendre plus explicites peut faciliter la navigation sans ajouter de blocs ni changer le design. Traduire aussi la page 404 et les messages d’erreur génériques.

## Mesures mobiles ponctuelles

Chromium, fenêtre de 393 × 706, appareil mobile simulé, sans ralentissement réseau ou processeur, une visite par page, refus des cookies. Les chiffres sont des mesures de laboratoire, pas les Core Web Vitals des visiteurs Google.

| Page publiée | LCP observé | CLS observé | Réponse initiale observée |
|---|---:|---:|---:|
| Accueil | 1 248 ms | 0 | 549 ms |
| Prestations | 564 ms | 0 | 128 ms |
| Réalisations | 564 ms | 0 | 207 ms |
| Contact | 692 ms | 0 | 139 ms |

Aucun débordement horizontal n’a été relevé sur ces quatre pages. Le clic sur le refus des cookies a produit des événements de 16 à 32 ms sur le site publié ; cela ne constitue pas un INP représentatif des parcours des visiteurs. L’assistant est déjà chargé au premier clic, le pixel publicitaire attend le consentement et les polices ont des préconnexions. Ne pas supprimer ces fonctionnalités pour gagner un score.

## Demande de recherche locale

Estimations Semrush, base France : « jardinier valenciennes » 110 recherches/mois, « jardinier paysagiste valenciennes » 30, « entretien jardin valenciennes » 40 et « entretien jardin denain » 40. Les autres termes locaux examinés ont un volume déclaré nul ou inconnu ; cela ne signifie pas absence de demande. Les difficultés estimées sont faibles pour les termes renseignés mais ne garantissent aucun classement.

Les résultats consultés pour Valenciennes traitent déjà l’entretien ponctuel/régulier, les haies et le devis. L’avantage à développer est la qualité des vrais chantiers et des réponses utiles, pas la répétition des mots-clés.

## Google Search Console : limite d’accès

Aucune connexion Google Search Console n’est liée au projet, et aucun compte accessible n’a été trouvé parmi les connexions de ce service. L’indexation réelle, les impressions, les clics et l’historique d’exploration restent inconnus ici. Une réponse HTTP 200 ne prouve pas l’indexation.

Aucun sitemap n’a été soumis par cet audit. Après connexion à un compte autorisé, choisir une propriété vérifiée couvrant https://blondeljardin.com, consulter le sitemap et inspecter des URL précises. Vous pouvez aussi le faire directement dans Search Console : vérifier la propriété, ouvrir Sitemaps et renseigner https://blondeljardin.com/sitemap.xml, puis examiner l’accueil et les pages importantes dans Inspection de l’URL. Ne pas annoncer cette opération comme faite avant son résultat réel.

## Résultats SEO enregistrés dans Lovable

0 anomalie marquée failing dans les résultats enregistrés. Tous les scanners sont toutefois périmés : les lignes ci-dessous ne constituent pas un diagnostic actuel. Le diagnostic ci-dessus repose sur les contrôles réalisés pendant cet audit.

| Finding | Level | State |
|---|---|---|
| Public pages explain the garden services | mid | passing |
| No additional search action is supported | low | passing |
| Social previews are page-specific | low | passing |
| No structured data to validate | low | passing |
| Home page is reachable | low | passing |
| AI assistants can see your site as markdown | low | passing |
| Search engines see your fully-rendered pages | low | passing |
| Crawler rules look good | low | passing |
| Sitemap looks good | low | passing |
| Page basics are set | low | passing |
| Site icon is set up for search | low | passing |
| Home page search metadata is set | low | passing |
| Social preview basics are set | low | passing |
| Site-wide fallback description is too thin | low | fixed |

La ligne ancienne « No structured data to validate » ne décrit plus le code actuel, qui contient bien des données structurées.

## Ordre proposé après ce diagnostic

1. Conserver les balises, routes et sitemap déjà corrects ; corriger les textes génériques anglais et les liens imprécis.
2. Ajouter la gestion des articles et de leurs brouillons dans l’admin, sans perdre les conseils existants.
3. Ajouter les informations facultatives par photo et la consultation/édition SEO protégée.
4. Préparer les nouveaux conseils sourcés et compléter le secteur sans pages artificielles.
5. Vérifier les règles de publication, les accès, les routes, les métadonnées, le sitemap, les interactions et les performances ; exécuter les tests et le contrôle de production, puis fournir le rapport final.

Aucun test de sauvegarde connecté, aucun envoi de devis ni contrôle de production n’a été exécuté à ce stade d’audit. Ils appartiennent à la phase de modification et de vérification finale. Rien ne sera publié automatiquement.
