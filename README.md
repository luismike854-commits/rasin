# RÈVORA — *Une enfance, des racines, mille mondes.*

RÈVORA est une application web SaaS de création de **livres illustrés, interactifs et personnalisés pour enfants**, ancrés dans le merveilleux haïtien. L'enfant crée son héros (avatar illustré, sans photo), choisit un univers parmi huit collections, construit son aventure (mission, pouvoir, objet magique, lieu réel d'Haïti), puis lit un livre où il prend des décisions et dont la fin répond à ses choix. Chaque livre se termine par **« Derrière la magie »**, qui sépare le vrai de l'inventé, avec des sources.

Interface et histoires en **kreyòl ayisyen, français et anglais**.

## Ce qui fonctionne sans aucune clé externe

| Parcours | État |
|---|---|
| Compte parent, connexion, sessions sécurisées | ✅ |
| Créateur de héros (7 coiffures, 6 tenues, teints, accessoires, personnalité, talents, 6 compagnons) + fiche de référence visuelle | ✅ |
| Atelier en 4 étapes, « Idée magique », 3 longueurs, 3 langues | ✅ |
| Génération du livre (moteur de démonstration : **textes rédigés par l'équipe, sans IA**, signalé comme tel) | ✅ |
| Lecteur : pages animées, choix interactifs, plein écran, taille du texte, balayage tactile, clavier, progression sauvegardée | ✅ |
| Export PDF (mise en page d'impression → « Enregistrer au format PDF ») | ✅ |
| Bibliothèque, espace parental (verrou PIN, profils enfants, demandes d'achat, export/suppression des données) | ✅ |
| Crédits (première histoire offerte, grand livre), abonnements configurables depuis l'admin | ✅ |
| Administration : stats, intégrations, formules et packs, catalogue (publication, import JSON validé), base culturelle, signalements, familles | ✅ |
| 8 aventures complètes × 3 langues × 3 longueurs × 4 fins + 6 lieux réels + 21 fiches culturelles sourcées | ✅ |

## Ce qui nécessite une clé ou une validation avant la production

Voir **[docs/INTEGRATIONS.md](docs/INTEGRATIONS.md)**. En résumé : adaptation des textes par IA (Anthropic), illustrations IA et modération externe (OpenAI), narration (ElevenLabs), paiements (Stripe, d'abord en mode test), stockage S3. Chaque service absent est affiché comme **non configuré** sur `/etat-des-services` et dans l'administration ; aucune intégration n'est simulée.

Avant tout lancement commercial : revue juridique (RGPD, COPPA…), validation éditoriale des fiches culturelles (toutes importées « à vérifier »), relecture du kreyòl par des locuteurs natifs. Voir [docs/CHILD_SAFETY.md](docs/CHILD_SAFETY.md) et [docs/CULTURAL_REVIEW.md](docs/CULTURAL_REVIEW.md).

## Démarrage rapide

Prérequis : Node.js 20+ (22 recommandé), PostgreSQL 14+.

```bash
npm install
cp .env.example .env          # renseigner DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD (et SEED_DEMO=true en local)
createdb revora               # ou via psql
npm run db:setup              # migrations + données (collections, aventures, culture, formules, admin)
npm run dev                   # http://localhost:3000
```

Avec `SEED_DEMO=true` : compte parent de démonstration `demo@revora.test` / `revora-demo-2026` (profil « Naïka », 6 crédits).

## Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` / `build` / `start` | Développement, build de production, serveur |
| `npm run lint` | Vérification TypeScript |
| `npm run db:migrate` | Applique les migrations SQL de `db/migrations` (une seule fois chacune) |
| `npm run db:seed` | Données de démarrage (idempotent) |
| `npm test` | Tests unitaires (moteur d'histoires, catalogue, traductions, sécurité) |
| `TEST_DATABASE_URL=… npm test` | + tests d'intégration sur une base dédiée (**réinitialisée**) |

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — structure, modèle de données, moteur d'histoires, sécurité
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — GitHub → Render, Stripe, S3, mise en production
- [docs/INTEGRATIONS.md](docs/INTEGRATIONS.md) — services externes, clés, état par défaut, checklist de lancement
- [docs/CONTENT.md](docs/CONTENT.md) — écrire et importer une aventure, étendre le catalogue à 100+ livres
- [docs/CHILD_SAFETY.md](docs/CHILD_SAFETY.md) — protection des enfants et vie privée
- [docs/CULTURAL_REVIEW.md](docs/CULTURAL_REVIEW.md) — charte culturelle et processus de validation
- [docs/ART.md](docs/ART.md) — illustrations peintes : provenance, héros en calques, ajout de décors
- [docs/BRAND.md](docs/BRAND.md) — logo et couleurs de la marque
- [docs/ROADMAP.md](docs/ROADMAP.md) — évolutions prévues (BD, livres audio, impression…)

Stack : Next.js 15 (App Router) · TypeScript · Tailwind CSS · PostgreSQL (`pg`, migrations SQL) · Stripe · S3 · API d'IA interchangeables.
