# AI-Job-Hunter

**Objectif :** passer d'une recherche manuelle sur 5 plateformes à un pipeline centralisé de recrutement personnel.

## Fonctionnalités actuelles
- 🔎 Recherche d'offres via JSearch, et ajout d'offres à la main
- 🔗 Liens de recherche directs vers LinkedIn, Indeed, HelloWork et Welcome to the Jungle
- 📄 Lecture du CV (PDF ou texte) pour repérer les compétences
- 🔔 Suivi des candidatures, avec signal de relance après 7 jours
- 👤 Aucune candidature envoyée automatiquement

<!-- - ✉️ Candidature en un clic (copie la lettre, ouvre l'offre) et mail pré-rédigé, 
- 📝 Lettre de motivation à partir d'un modèle, modifiable, 
- 📊 Score selon les compétences présentes dans le texte de l'offre, 
- 📰 Newsletter quotidienne des offres du jour les plus pertinentes -->

## Déploiement sur Vercel
1. Créez un compte RapidAPI, abonnez-vous à « JSearch » (vérifiez les quotas et le prix) et copiez la clé.
2. Dézippez le projet, puis lancez `npx vercel` dans le dossier `ai-job-hunter`.
3. Dans Vercel, *Settings > Environment Variables*, ajoutez `RAPIDAPI_KEY` et `APP_PASSWORD` (mot de passe de votre choix, qui protège votre quota).
4. Lancez `npx vercel --prod`.

Avec GitHub : placez le contenu dézippé à la racine du dépôt (pas le fichier .zip), puis importez le dépôt dans Vercel.

## Newsletter quotidienne
Créez un compte Resend **avec l'adresse qui recevra les offres**, puis ajoutez dans Vercel et redéployez :

| Variable | Exemple |
|---|---|
| `RESEND_API_KEY` | clé Resend |
| `CRON_SECRET` | longue chaîne aléatoire |
| `MAIL_TO` | votre adresse |
| `JOB_QUERY` | administrateur système |
| `JOB_CITY` | Lyon |
| `SKILLS` | linux,docker,n8n |
| `MIN_SCORE` | 30 (facultatif) |

L'envoi est programmé chaque matin (06:00 UTC). Sans offre pertinente, aucun mail ne part. Les filtres du mail viennent de ces variables, pas du CV chargé dans le navigateur.

## Sources des offres
JSearch s'appuie sur Google for Jobs, qui agrège des annonces de LinkedIn, Indeed et d'autres. La présence d'offres Welcome to the Jungle ou HelloWork n'est pas garantie.

## État du projet
Première version :
- La syntaxe est vérifiée, mais la recherche n'a pas encore été testée avec une clé API.
- Hermes Agent, n8n et Supabase ne sont pas encore branchés. Docker et Tailscale ne sont pas encore utilisés.
- Les données restent dans le navigateur.

## Prochaines étapes
- [ ] Tester la recherche avec une vraie clé
- [ ] Supabase : retrouver ses données sur tous ses appareils
- [ ] n8n : automatiser la collecte et les relances
- [ ] Hermes Agent : matching et lettres par IA
- [ ] Génération de CV personnalisés
- [ ] Déploiement des services avec Docker et Tailscale
      
https://docs.rapidapi.com/docs/configuring-api-security

idea : 0Cpramp
