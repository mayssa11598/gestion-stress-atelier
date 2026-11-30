# 🧠 Gestion du Stress : Comment transformer la pression en énergie positive

Application web interactive conçue pour animer un atelier participatif sur la gestion du stress (module PEP — ISI Ariana). Les participants répondent à 4 mises en situation réalistes depuis leur smartphone, reçoivent un profil psychologique personnalisé généré par IA, et voient leurs résultats s'afficher en direct sur le mur collectif projeté en salle.

---

## ✨ Fonctionnalités principales

- **Expérience Participant (`/`)** :
  - Interface mobile-first fluide et sans friction (saisie libre sans texte d'exemple).
  - 4 scénarios immersifs sous pression :
    1. *L'erreur publique* (message envoyé dans un groupe officiel par erreur).
    2. *L'attente prolongée* (silence face à une réponse urgente et décisive).
    3. *La catastrophe en examen* (incident matériel à 15 minutes de la fin).
    4. *Le crash en direct* (bug technique devant un jury ou un public).
  - **Analyse IA personnalisée** : archétype sous pression, score de maîtrise (`/100`), traits dominants, super-force naturelle, point de vigilance et déclic énergie positive.
- **Écran Live / Tableau de bord collectif (`/screen`)** :
  - Synchronisation en temps réel via **Supabase Realtime** (apparition instantanée des cartes des participants).
  - QR Code dynamique généré automatiquement pour rejoindre l'atelier en un scan.
  - Bouton de réinitialisation protégé par code PIN pour vider le mur entre deux sessions.
- **Haute disponibilité & Résilience** :
  - Chaîne de bascule automatique entre plusieurs modèles rapides via **OpenRouter** (`Gemma 4`, `Nemotron 3.5 Lightning`, `openrouter/free`) avec timeout strict de 6 secondes et filet de sécurité local garantissant zéro erreur lors d'une utilisation simultanée en salle.

---

## 🛠️ Stack Technique

- **Frontend** : [Next.js 16](https://nextjs.org/) (App Router), React, TypeScript, Tailwind CSS, Framer Motion, `qrcode.react`
- **Base de données & Temps réel** : [Supabase](https://supabase.com/) (PostgreSQL + Row Level Security + Realtime)
- **Intelligence Artificielle** : [OpenRouter API](https://openrouter.ai/)
- **Déploiement** : [Vercel](https://vercel.com/)

---

## 📁 Structure du projet

```text
├── schema.sql                             # Script SQL de création de la table et des règles RLS Supabase
├── src/
│   ├── app/
│   │   ├── page.tsx                       # Interface participant (4 scénarios + carte de résultat IA)
│   │   ├── screen/page.tsx                # Mur temps réel projeté en salle + QR Code + Reset PIN
│   │   └── api/analyze/route.ts           # Route API d'analyse IA (OpenRouter + fallback + Supabase)
│   ├── components/
│   │   ├── ResultStoryCard.tsx            # Carte visuelle du profil psychologique
│   │   └── SituationIllustration.tsx      # Illustrations des 4 mises en situation
│   ├── lib/
│   │   ├── situations.ts                  # Définition des 4 scénarios de l'atelier
│   │   └── supabase.ts                    # Client Supabase
│   └── types/
│       └── stress.ts                      # Types TypeScript (réponses & profils)
