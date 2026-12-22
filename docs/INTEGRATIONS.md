# Intégrations externes

Principe : **aucune clé n'est exposée au navigateur** (pas de variable `NEXT_PUBLIC_*` sensible ; tous les appels partent des routes serveur). Quand un service n'est pas configuré, l'application le dit clairement (`/etat-des-services`, administration, libellés dans l'atelier et le lecteur) et propose une expérience de démonstration **identifiée comme telle**.

| Service | Variables | Sans configuration | Avec configuration | Validation avant production |
|---|---|---|---|---|
| Base de données | `DATABASE_URL`, `DATABASE_SSL` | Pages applicatives indisponibles (message explicite) | — | Sauvegardes automatiques |
| Adaptation des histoires (Anthropic Claude) | `ANTHROPIC_API_KEY`, `AI_STORY_MODEL` | Moteur de démonstration : assemblage déterministe des textes rédigés (badge « Moteur de démonstration ») | Option « Adaptation par IA (+1 crédit) » : réécriture des textes à l'âge et au caractère du héros, structure et faits culturels conservés, texte modéré ; en cas d'échec, retour aux textes rédigés **sans surcoût** avec avertissement | Tests qualité kreyòl, revue des conditions d'utilisation pour contenus enfants |
| Traduction | (même clé) | Les 8 aventures sont déjà rédigées dans les 3 langues | L'IA écrit directement dans la langue du livre | Relecture native |
| Illustrations IA (OpenAI Images) | `OPENAI_API_KEY`, `AI_IMAGES_ENABLED=true`, `AI_IMAGE_MODEL` | Illustrations vectorielles RÈVORA dessinées à partir de la fiche du héros (cohérence garantie) | Formule Famille, bouton « ✦ Illustrations IA » du lecteur (validation parentale) : génération en arrière-plan avec progression, une image par page d'après la description visuelle du héros (sans prénom), stockée en S3, servie au propriétaire (et aux admins pour la revue). 2 crédits par livre, remboursés si aucune image n'est créée ; reprise gratuite des pages manquantes. Une page signalée voit son image masquée jusqu'à la revue | Revue de la cohérence visuelle, modération des images, vérifier que l'hébergement garde le processus actif pendant la génération (≈ 1 min par livre) |
| Modération | `OPENAI_API_KEY` | Filtre local toujours actif | + API de modération ; indisponible ⇒ texte considéré comme signalé (prudence) | Ajuster la liste locale, procédure de traitement des signalements |
| Narration (ElevenLabs) | `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_HT/FR/EN/DEFAULT`, `ELEVENLABS_MODEL` | Bouton « Écouter » = voix du navigateur, libellée « hors service RÈVORA » | Synthèse côté serveur à partir du texte du livre (reconstruit par le serveur) ; audio gardé dans le stockage (une page déjà écoutée ne consomme plus de caractères) ; si une voix manque pour la langue du livre ou si le service échoue, le lecteur le signale et bascule sur la voix du navigateur | Vérifier que le modèle prononce correctement le kreyòl, droits d'usage des voix |
| Paiements (Stripe) | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_REVEUR`, `STRIPE_PRICE_FAMILLE`, `STRIPE_LIVE_ENABLED` | Boutons d'achat désactivés + bandeau « paiements non configurés » | `sk_test_…` : mode test (bandeau) ; `sk_live_…` refusé tant que `STRIPE_LIVE_ENABLED≠true` | Tests complets en mode test, CGV, fiscalité |
| Stockage (S3 compatible) | `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Dossier local `./storage` (non persistant sur Render) | Illustrations IA et audio de la narration | Bucket privé, chiffrement |

## Remplacer un fournisseur

Chaque intégration est isolée dans `src/lib/ai/*.ts` (`story.ts`, `image.ts`, `tts.ts`, `moderation.ts`) avec une fonction d'entrée unique et l'état dans `status.ts`. Pour changer de fournisseur, réécrire la fonction concernée en conservant sa signature ; le reste de l'application ne change pas.

## Checklist de lancement commercial

- [ ] Revue juridique internationale (RGPD, COPPA, lois locales), CGU/CGV, politique de confidentialité validée
- [ ] Fiches « Derrière la magie » validées par des spécialistes (statut `validated` dans l'admin)
- [ ] Relecture du kreyòl par des locuteurs natifs et des enseignants
- [ ] Stripe testé de bout en bout en mode test (abonnement, renouvellement, annulation, packs, webhook) puis `STRIPE_LIVE_ENABLED=true`
- [ ] Stockage S3 configuré, sauvegardes PostgreSQL activées
- [ ] Conditions d'utilisation des fournisseurs d'IA compatibles avec un public enfant ; aucune donnée parent transmise
- [ ] `SEED_DEMO=false` en production, mot de passe administrateur robuste
