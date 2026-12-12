# Assistant Blondel Jardin

## Ajout
- Bouton discret sur Accueil, Projets et Contact, absent de l’administration.
- Une discussion en mémoire : fermer la fenêtre ou changer de page publique conserve l’échange ; actualiser ou quitter le site l’efface.
- Réponses françaises progressives, conseils adaptés au Nord, suggestions initiales, arrêt volontaire, copie et nouvelle conversation.
- Aucune modification du menu, des sections, du pied de page ou du formulaire de devis.

## Fichiers
- `src/components/garden-assistant.tsx` : bouton et chargement à la demande.
- `src/components/assistant-panel.tsx` : discussion AI Elements.
- `src/lib/assistant.ts` : validation et instructions.
- `src/lib/assistant.server.ts` et `src/routes/api/public/assistant.ts` : connexion IA sécurisée et streaming.
- `src/lib/assistant.test.ts` : protection des messages.
- `src/generated/ai-gateway/models.d.ts` : contrats générés.
- `src/routes/__root.tsx`, `src/styles.css`, `src/components/ui/button.tsx` : intégration et compatibilité des contrôles.
- Composants AI Elements installés et migrations `assistant_usage`.

## Configuration
Secrets serveur existants requis : `LOVABLE_API_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`. Aucune clé dans le navigateur. Le SDK gère la clé IA et ses erreurs. Modèle : `openai/gpt-6-astra`, Responses, raisonnement faible, budget maximal de 1 200 tokens (réponse et raisonnement). Les échanges utilisent les crédits IA du projet.

## Limites et confidentialité
- Question de 1 000 caractères maximum ; historique de 61 messages et 30 000 caractères maximum, jamais tronqué. Un nouvel échange est demandé lorsque la limite est atteinte.
- Limite atomique : 5 demandes par minute, 30 par jour par connexion et 100 par jour pour le site (UTC). Une tentative acceptée consomme un compteur même si la génération échoue.
- Les connexions sans adresse fiable fournie par la plateforme partagent un même compteur. La vérification d’origine empêche les appels depuis d’autres sites, sans remplacer les limites serveur contre un client hostile.
- Les compteurs ne contiennent ni texte, ni nom, ni adresse IP brute : uniquement une empreinte quotidienne, une période et un nombre. Les périodes expirées sont supprimées à la prochaine demande ; aucune purge planifiée n’est ajoutée. Ce sont des données techniques pseudonymisées, pas une anonymisation garantie.
- Les questions sont transmises via Lovable AI au fournisseur pour répondre. Le modèle choisi est déclaré à rétention zéro dans le catalogue consulté. Blondel Jardin ne sauvegarde pas les échanges. L’information est accessible dans la discussion ; éviter les données personnelles.
- Pas de météo en direct ni de statistiques nominatives. Les conseils ne sont pas un diagnostic et ne remplacent pas une inspection.

## À distinguer
Validation : trois générations réelles (haie, photinia en décembre, travaux saisonniers à Valenciennes), réponses françaises courtes et contexte conservé. Ouverture, fermeture, nouvelle discussion, navigation vers Projets, effacement à l’actualisation, absence en admin et erreur 429 vérifiés. Captures téléphone 393 × 706, tablette 820 × 1180 et ordinateur 1280 × 1800 sans débordement. Aucun défaut d’exécution signalé par le navigateur. Aucun envoi de faux devis.

Les fichiers de l’assistant passent le contrôle de code sans erreur (avertissements des composants installés uniquement). Le contrôle global signale des défauts de format et de code préexistants dans le reste du site ; ils restent hors périmètre. La vérification automatique de compilation est réussie.

Trois alertes de sécurité étaient déjà présentes avant cet ajout : fonctions existantes exécutables publiquement ou par comptes connectés, et protection contre les mots de passe compromis désactivée. Elles ne sont pas modifiées par cette fonctionnalité.