# Rapport SEO avancé — Blondel Jardin

13 décembre 2026. Domaine principal : https://blondeljardin.com.

## Résultat et limites

La mission approuvée complète les fondations déjà correctes, sans refonte et sans publication automatique. L’aperçu contient désormais la gestion des conseils, des réglages SEO et des informations propres aux photos. Les trois conseils existants restent visibles aux mêmes adresses ; cinq nouveaux sujets sont enregistrés en brouillons, invisibles aux visiteurs.

Le contrôle de production a réussi, ainsi que les 97 tests automatisés. Les parcours publics et les nouveaux onglets ont été exercés sur téléphone et ordinateur. Les sauvegardes dans l’admin ont été testées avec des réponses simulées : cela ne remplace pas une vérification avec le compte propriétaire réel. Ce projet utilise un compte Supabase externe dont la session ne peut pas être créée ici.

## 1. Ce qui a été conservé

- Identité beige et vert forêt, typographie, navigation générale et présentation épurée.
- Accueil, formulaire de devis, assistant jardinage et avis Google.
- Les cinq prestations et les trois pages locales existantes : Valenciennes, Hérin et Denain.
- Les douze chantiers réels, leurs titres, communes, prestations, couvertures originales, albums et vidéos.
- Les canoniques propres aux pages, les données structurées déjà correctes et les anciennes adresses.
- La redirection permanente de l’ancienne page plantation vers plantation-amenagement.

Aucune nouvelle page locale artificielle, aucun chantier, avis, tarif ni date historique n’a été inventé.

## 2. Conseils depuis l’administration

L’onglet **Conseils** permet de créer, modifier, prévisualiser et supprimer un conseil, avec :

- Titre et adresse personnalisée, conservée après création.
- Introduction, sections H2 et sous-sections H3.
- Description SEO et texte ALT de la photo principale.
- Illustration libre avec crédits conservés, ou photo personnelle.
- Points à retenir, sources et lien vers une prestation concernée.
- Brouillon ou article visible, avec confirmation avant de rendre un texte public.

Les trois textes déjà présents sont conservés avec leur contenu et leurs sources en français. Leur date de publication historique reste inconnue ; aucune date de migration ne leur est attribuée comme date de publication.

Les cinq nouveaux brouillons rédigés pour cette mission sont :

1. Quand tailler une haie dans le Nord ?
2. Comment entretenir sa pelouse au printemps ?
3. Quand faut-il débroussailler son terrain ?
4. Comment préparer son jardin avant l’hiver ?
5. À quelle fréquence faut-il entretenir son jardin ?

Le sixième sujet demandé, la première tonte de l’année, était déjà traité. Il n’a pas été dupliqué. Les nouveaux textes s’appuient sur des références françaises déjà utilisées, notamment la LPO, Rustica et Jardins de France. Ils attendent votre relecture, notamment pour confirmer l’adaptation à vos pratiques professionnelles. Ce sont des propositions éditoriales, pas des récits de chantiers réalisés.

Les brouillons ne sont ni proposés dans la rubrique publique, ni présents dans le sitemap. Une tentative de visite directe d’un brouillon reçoit une vraie réponse 404. Les accès anonymes à Supabase ont été testés sans filtre de visibilité : seuls les trois conseils publiés sont lisibles, et la lecture explicite des brouillons ne renvoie aucune ligne.

## 3. Suivi et édition SEO

L’onglet **SEO** permet de choisir une page, de modifier son titre et sa description, et de décider de la masquer aux moteurs de recherche. Les champs vides conservent les métadonnées actuelles. Le choix noindex demande confirmation et exclut la page du sitemap.

Le bouton **Contrôler le HTML de l’aperçu** relève réellement :

- Le titre et la description rendus.
- Le nombre de titres H1.
- La canonique.
- La consigne d’indexabilité présente dans le HTML.

L’indexation Google est explicitement indiquée comme inconnue. Aucun score ni chiffre Google n’est simulé. La date affichée concerne une modification enregistrée des métadonnées, pas une date de contenu inventée. La canonique reste l’adresse de la page, sur blondeljardin.com.

Les trois conseils historiques et les futurs articles disposent de métadonnées propres et de données Article. Les dates de publication des nouveaux conseils seront celles du choix explicite de publication ; leurs modifications pourront ensuite fournir une date réelle au sitemap.

## 4. Réalisations et photos

Dans **Projets**, les détails facultatifs permettent de saisir un texte ALT pour chaque photo et de préciser **Avant les travaux**, **Après les travaux** ou **Non précisé**. Ces informations sont liées aux URL des médias : la réorganisation de l’album ne les détache pas des photos.

Les textes ALT sont utilisés sur les couvertures et dans la photo agrandie. Sans texte personnalisé, une description cohérente est construite à partir du titre et de la commune. Aucun lieu ni état avant/après n’est deviné.

### Allègement des couvertures

Le contrôle du poids réel a identifié plusieurs photos de plus de 6 Mo, dont une couverture de 10,26 Mo. Douze couvertures disposent maintenant de copies WebP adaptées à l’écran, sans changement de cadrage et sans remplacement des originaux.

| Ensemble des 12 couvertures | Poids total |
|---|---:|
| Originaux | 48,45 Mo |
| Versions de largeur proche de 640 px | 2,06 Mo |
| Grandes versions, sans agrandissement artificiel | 5,05 Mo |

Cela représente environ **96 % de réduction** pour l’ensemble des petites copies et **90 %** pour les grandes. La couverture de 10,26 Mo dispose notamment d’une petite copie de 188 Ko. Le navigateur choisit selon la largeur et la densité de l’écran : il ne télécharge pas systématiquement toutes les copies.

Les copies légères sont utilisées dans Réalisations, les galeries des prestations/pages locales et l’affichage agrandi quand la photo possède une copie. Les autres photos d’albums et les vidéos conservent leur fonctionnement. Les futurs ajouts de photos préparent aussi des copies WebP dans l’admin ; l’original reste conservé. Ce chemin d’envoi réel reste à vérifier avec votre compte et votre appareil.

## 5. Navigation et secteur

- Les liens des cartes de prestations sont désormais explicites : « Voir… » plutôt que « Découvrir » seul.
- Les liens entre prestations, réalisations, conseils et devis sont conservés.
- La présentation du secteur mentionne sobrement les communes demandées, sans créer de pages interchangeables ni prétendre y avoir réalisé des chantiers.
- La page 404 et les messages génériques d’erreur ont été traduits en français.

## 6. Sitemap, routes et données structurées

Le sitemap conserve les routes publiques réellement prévues et ajoute uniquement les conseils publiés. Il retire les articles supprimés ou remis en brouillons et les pages noindex. Il reste sans date artificielle pour les pages fixes ; un lastmod n’est ajouté qu’avec un contenu éditorial enregistré et une date réelle.

Contrôles effectués :

- 16 adresses publiques uniques dans le sitemap actuel.
- 16 réponses HTTP 200 sur ces pages.
- 16 titres uniques et 16 descriptions uniques.
- Un H1 et une seule canonique correcte par page.
- Données JSON-LD lisibles et syntaxiquement valides ; pas de faux AggregateRating ajouté.
- Liens internes publics résolus vers l’inventaire existant.
- Brouillons en 404 et administration toujours derrière la connexion, avec noindex.

La lecture syntaxique des JSON-LD ne garantit pas l’éligibilité à un résultat enrichi de Google.

## 7. Vérifications et performances

- **97 tests automatisés réussis**, dont sauvegarde de brouillons, confirmation de publication, H3, édition SEO, noindex, anciennes adresses, ALT, copies légères et exclusion du sitemap.
- **Contrôle de production réussi** sans publication.
- Parcours publics et onglets admin testés à **393 × 706** et **1280 × 1800**.
- Admin testé avec données simulées : édition d’un conseil, brouillon, prévisualisation, métadonnées, contrôle HTML et description/état d’une photo.
- Formulaire Contact testé avec une demande incomplète : les trois erreurs attendues sont affichées. Aucun vrai devis ni email de test n’a été envoyé.
- Galerie et fenêtre photo vérifiées avec chargement des copies WebP.
- Aucun débordement horizontal relevé dans les parcours contrôlés.

Dernière mesure ponctuelle dans l’aperçu, Chromium mobile simulé, sans ralentissement réseau ou processeur :

| Page | LCP observé | CLS observé |
|---|---:|---:|
| Accueil | 968 ms | 0 |
| Prestations | 524 ms | 0 |
| Réalisations | 456 ms | 0 |
| Contact | 644 ms | 0 |

Les événements du refus des cookies ont été observés à 16 ms lors de cette série. Il ne s’agit pas d’un INP représentatif, ni des Core Web Vitals des visiteurs Google. Les mesures de l’aperçu et celles du site publié ne sont pas directement comparables.

## 8. Actions qui nécessitent votre intervention

1. **Connexion admin réelle** : modifier un conseil, enregistrer un brouillon, relire sa prévisualisation, enregistrer un titre SEO et vérifier une photo avec un texte ALT. Les contrôles simulés ne certifient pas la sauvegarde avec votre compte.
2. **Relecture des cinq nouveaux conseils** : confirmer les formulations, les sources et l’illustration avant de les rendre visibles.
3. **Publication de l’application** : aucun déploiement public n’a été lancé. Les nouveaux onglets, les photos légères et les changements de métadonnées rejoindront blondeljardin.com à la prochaine publication. Une fois cette version publiée, un conseil rendu visible ou des métadonnées sauvegardées modifieront les contenus enregistrés sans nécessiter une nouvelle publication de l’application.
4. **Google Search Console** : aucun accès autorisé n’est disponible ici. L’indexation, les impressions et les clics restent inconnus. Aucune soumission de sitemap ni demande d’indexation n’a été réalisée. Utiliser une propriété vérifiée couvrant https://blondeljardin.com, renseigner https://blondeljardin.com/sitemap.xml dans Sitemaps et inspecter les pages importantes dans Inspection de l’URL.
5. **Alertes de sécurité préexistantes** : trois avertissements restent signalés par Supabase, concernant l’exécution de fonctions privilégiées par les visiteurs/les comptes connectés et la protection des mots de passe compromis désactivée. Les nouvelles règles des conseils et du SEO n’ont introduit aucune alerte de sécurité ; elles limitent les écritures aux administrateurs. Ces avertissements antérieurs n’ont pas été modifiés dans cette mission.
6. **Email des devis, attente antérieure distincte** : la réception réelle reste à confirmer après vérification du domaine d’envoi. Aucun envoi n’a été exercé pendant cette mission.

Aucune position Google ni hausse de demandes de contact ne peut être garantie par ces contrôles. Les améliorations rendent le site plus facile à gérer, ses informations plus fiables et les photos de ses chantiers sensiblement plus légères.
