# AI-Job-Hunter

**Objectif :** passer d'une recherche manuelle sur plusieurs plateformes à un pipeline centralisé et intelligent de recherche d'emploi et de gestion des candidatures.

### Fonctionnalités
- 🔎 Collecte (scraping-data) et centralisation des offres d'emploi (tab,excel or notion...).
- 🤖 Analyse des offres et matching avec mon CV et mes compétences (like ATS system).
- 📊 Classement des opportunités selon leur pertinence (scoring for users).
- 📝 Génération personnalisée de CV et lettres de motivation (ai agent).
- 🔔 Suivi des candidatures et relances (times?).
- 👤 Validation humaine avant chaque candidature (for security !).
  
### Architecture
- **Hermes Agent (VPS)** / local (test : ollama "llama model")  : analyse et raisonnement IA.
 > (VPS using for security of your data : VPS Cloud like : Hostinger, AWS, GoogleCloud, OracleCloud)
- **n8n** : orchestration et automatisation des workflows (include API key !).
- **Supabase** : base de données centralisée. (postgre)
- **Docker** : déploiement des services. (for isolation/security) > think/brainstorming to kbctl transition ! (pods, deployment...)
- **Tailscale** : communication sécurisée entre les infrastructures. (VPN mesh network/WireGuard)
>> ? To see later to publish by using CloudFlare domain name? test via Vercel / OVH / Tailscale

### Objectif final
Construire un assistant personnel de recrutement, modulaire, sécurisé et évolutif, capable de simplifier et d'optimiser l'ensemble du processus de candidature.
Cp-Ramps lkn scrap ? / offers API ?
Author : benamir0x
