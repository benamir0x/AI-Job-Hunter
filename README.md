# AI-Job-Hunter

Objectif : passer d'une recherche manuelle sur 5 plateformes à un pipeline centralisé de recrutement personnel.

## Déployer sur Vercel
1. Sur RapidAPI, abonnez-vous à l'API « JSearch » et copiez votre clé.
2. Dans ce dossier : `npx vercel`
3. Dans Vercel, Settings > Environment Variables, ajoutez `RAPIDAPI_KEY` et `APP_PASSWORD` (un mot de passe long, de votre choix).
4. Redéployez : `npx vercel --prod`

## Limites
- JSearch s'appuie sur Google for Jobs : la couverture de chaque site n'est pas garantie.
- Les données restent dans le navigateur (pas de synchronisation).
- Le score et la lettre utilisent des règles simples, pas encore d'IA.
- Aucune candidature n'est envoyée automatiquement.
