# Architecture

```
src/
  app/                    Pages (App Router) et routes API (app/api/**/route.ts)
  components/
    art/                  Illustrations SVG originales : HeroFigure, CompanionFigure, Scene (29 décors)
    reader/Reader.tsx     Lecteur interactif (client)
    forms/                Créateur de héros, atelier, espace parental, administration
    layout/, ui/          En-tête, pied de page, couverture, boutons d'action
  lib/
    content/              Données éditoriales : options, collections, culture, plans, aventures, schéma zod
    engine/               Moteur d'histoires (assemblage, chemins, échos) et fiche de référence du héros
    ai/                   Intégrations interchangeables : story, image, tts, moderation, status
    i18n/                 ht / fr / en (dictionnaires typés), langue par cookie
    server/               db (pg), auth, crédits, livres, catalogue, stripe, stockage S3, utilitaires HTTP
db/migrations/            SQL versionné (appliqué par scripts/migrate.ts)
scripts/                  migrate.ts, seed.ts
tests/                    moteur/catalogue, sécurité, intégration (base réelle)
```

## Parcours principal
1. **Héros** (`/heros/nouveau`) → `POST /api/heroes` : validation zod, modération du prénom, calcul de la **fiche de référence** (`reference_sheet`, dont une description anglaise stable utilisée pour chaque illustration IA).
2. **Atelier** (`/creer`) → `POST /api/books` :
   - `assembleBook` construit le livre à partir de l'aventure (graphe de nœuds), du héros et des sélections (mission, pouvoir, objet, lieu réel), dans la langue et la longueur choisies (7/8/9 pages) ;
   - option IA : `adaptBookWithAI` réécrit les textes (structure et faits inchangés), sortie structurée validée, textes modérés ; repli sur les textes rédigés ;
   - transaction : première histoire offerte (ligne de grand livre unique), débit des crédits (verrou `FOR UPDATE`), insertion du livre (contenu figé + instantané du héros).
3. **Lecture** (`/lire/[id]`) : le chemin dépend des décisions ; `PATCH /api/books/[id]/progress` enregistre décisions et page (le chemin est recalculé côté serveur, décisions invalides ignorées).
4. **Fin** : fin choisie + « échos » des choix précédents + « Derrière la magie » (fiches de la base culturelle avec statut de relecture).
5. **Illustrations IA** (formule Famille, facultatif) : `POST /api/books/[id]/illustrations` (validation parentale) crée une ligne `illustration_jobs` et débite 2 crédits dans la même transaction, puis la génération continue en arrière-plan (`after()` de Next.js) page par page ; `GET` renvoie la progression. Aucune image produite ⇒ remboursement (ligne `ai_illustrations_refund`, idempotente). Une génération sans progrès depuis 10 min (redémarrage du serveur) est clôturée et remboursée à la lecture suivante. Les prompts n'incluent jamais le prénom.
6. **Export** : `/lire/[id]/imprimer` (mise en page A4 paysage, choix manquants complétés), gratuit avec Rêveur/Famille, 1 crédit sinon (une seule fois par livre, validation parentale).

## Modèle de données (001_init.sql, 002_illustration_jobs.sql)
`users` (rôle parent|admin, PIN haché) · `sessions` (jeton haché, déverrouillage parental) · `child_profiles` · `heroes` · `collections` · `stories` (JSON + publication + version) · `culture_entries` (statut de relecture) · `books` (contenu figé, progression, mode demo|ai, statut) · `plans` / `credit_packs` (configurables) · `subscriptions` · `credit_ledger` (solde = somme ; index unique `(reason, ref)` pour l'idempotence) · `purchase_requests` · `reports` · `moderation_events` · `stripe_events` · `app_settings` · `illustration_jobs` (statut, progression, crédits, remboursement ; une seule génération active par livre).

## Rôles
- **parent** : ses héros, profils, livres, achats (après déverrouillage).
- **admin** : `/admin` et `/api/admin/*` (formules, packs, catalogue, base culturelle, signalements, crédits).

## Crédits
Court 1 · moyen 2 · long 3 · +1 adaptation IA · export PDF 1 (formule Découverte) · illustrations IA 2 par livre (remboursés si aucune image ; reprise des pages manquantes gratuite). Première histoire (courte ou moyenne) offerte. Crédits mensuels versés par le webhook `invoice.paid` (une fois par facture).

## Internationalisation
`LOCALES = ["ht","fr","en"]` ; ajouter une langue = un dictionnaire typé (`Dict`) + les textes `LText` des contenus (repli automatique sur le français). La langue du livre est indépendante de celle de l'interface.

## Évolutivité
Contenus = données ; intégrations isolées derrière une fonction ; formules en base ; scènes illustrées réutilisables. Voir [ROADMAP.md](ROADMAP.md).
