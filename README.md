# AI-Job-Hunter

**Objectif :** passer d'une recherche manuelle sur 5 plateformes à un pipeline centralisé de recrutement personnel.

## Fonctionnalités
- Analyse du CV par mots-clés (hard et soft skills)
- Jusqu'à 10 offres France Travail, et liens vers LinkedIn, Indeed, HelloWork, Welcome to the Jungle
- Lettre à partir d'un modèle, téléchargeable en .docx
- Aucune candidature envoyée automatiquement
- ICI, ON UTILISE QUE LE HTML FILE SLMT POUR LE FILTRE ! 

## Déploiement
1. Sur francetravail.io, créez un compte et une application, puis ajoutez l'API « Offres d'emploi ».
2. Dans Vercel, ajoutez `FT_CLIENT_ID` et `FT_CLIENT_SECRET`.
3. Redéployez.

## Newsletter (facultative)
Variables : `RESEND_API_KEY` (compte Resend créé avec l'adresse destinataire), `CRON_SECRET`, `MAIL_TO`, `JOB_QUERY`, `JOB_DEPT`, `SKILLS`, `MIN_SCORE`. Envoi chaque matin.

## Limites (but see before version with rapidAI..., but in this latest version ONLY USE EASELY TEST; how to functionniert hinter dem Jobsuchfilter....😂)- LinkedIn, Indeed et Welcome to the Jungle ne sont pas aspirés : seuls des liens de recherche sont proposés.
- Aucune candidature n'est envoyée automatiquement.

## Ne pas regarder les commentaires ! Merci pour votre compréhension ! pls ! > (Before version named "`index_before_old.html`")

Dies wurde von einer Website namens inspiriert  `UsehmkJseh.uge` > ps : à traduire Csr 😆


<!-- texte
https://www.mysimulator.uk/cryptography/2d-blind-signatures-lab/
virus ! https://www.boxentriq.com/ciphers/caesar-cipher
**Objectif :** passer d'une recherche manuelle sur 5 plateformes à un pipeline centralisé de recrutement personnel.

## Fonctionnalités actuelles
- 🔎 Recherche d'offres via JSearch, et ajout d'offres à la main
- 🔗 Liens de recherche directs vers LinkedIn, Indeed, HelloWork et Welcome to the Jungle
- 📊 Score selon les compétences présentes dans le texte de l'offre
- 📝 Lettre de motivation à partir d'un modèle, modifiable
- 📄 Lecture du CV (PDF ou texte) pour repérer les compétences
- ✉️ Candidature en un clic (copie la lettre, ouvre l'offre) et mail pré-rédigé
- 📰 Newsletter quotidienne des offres du jour les plus pertinentes
- 🔔 Suivi des candidatures, avec signal de relance après 7 jours
- 👤 Aucune candidature envoyée automatiquement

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

Tester Brièvemement (en cours)
HvIdeo by Cp-ram


 -->
