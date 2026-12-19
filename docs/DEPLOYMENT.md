# Déploiement (GitHub → Render)

## 1. Pousser le code sur GitHub
Le dépôt contient tout le nécessaire : `render.yaml`, migrations `db/migrations`, `scripts/seed.ts`.

## 2. Créer le Blueprint Render
1. Render → **New → Blueprint** → choisir le dépôt.
2. Render lit `render.yaml` : une base PostgreSQL `revora-db` et un service web `revora`.
3. Renseigner les variables marquées `sync: false` : au minimum `APP_URL` (URL publique), `ADMIN_EMAIL`, `ADMIN_PASSWORD` (≥ 12 caractères).
4. Déployer. À chaque démarrage, `startCommand` applique les migrations et le seed (idempotent ; les prix modifiés dans l'admin ne sont pas écrasés).
5. Vérifier `https://<app>/api/health` puis `/etat-des-services`.

## Offre gratuite (réglage actuel de `render.yaml`)
- Le site s'endort après 15 minutes sans visite ; le réveil prend environ une minute.
- La base gratuite (1 Go, sans sauvegarde) est **effacée 30 jours après sa création**, avec 14 jours de grâce pour passer au payant. Une seule base gratuite est permise par espace de travail Render.
- Les fichiers locaux (`./storage`) sont perdus à chaque mise en veille : configurer S3 avant d'activer les illustrations IA.
- Passer au payant sans perdre les données : avant la fin des 30 jours, changer l'offre de `revora-db` dans Render, puis remettre `plan: starter` et `plan: basic-256mb` dans `render.yaml` (les migrations peuvent alors revenir dans `preDeployCommand`).

## 3. Stripe (mode test d'abord)
1. Dashboard Stripe en **mode test** : créer deux produits à prix récurrent mensuel (Rêveur 9,99 USD, Famille 19,99 USD) ; copier les `price_…` dans `STRIPE_PRICE_REVEUR` / `STRIPE_PRICE_FAMILLE` (ou les saisir plus tard dans l'admin → Formules).
2. `STRIPE_SECRET_KEY=sk_test_…`.
3. Webhook : endpoint `https://<app>/api/stripe/webhook`, événements `checkout.session.completed`, `customer.subscription.created|updated|deleted`, `invoice.paid` ; copier le secret dans `STRIPE_WEBHOOK_SECRET`.
4. Activer le portail client Stripe (gestion/annulation d'abonnement).
5. Tester avec la carte `4242 4242 4242 4242`. Les packs de crédits fonctionnent sans prix Stripe préexistant (prix calculé depuis l'admin).
6. Passage en réel, après validation : clé `sk_live_…`, nouveau webhook live, prix live, **et** `STRIPE_LIVE_ENABLED=true`.

## 4. Stockage S3
Créer un bucket privé (AWS S3, Cloudflare R2, Scaleway…) et renseigner `S3_*`. Pour R2/MinIO, `S3_ENDPOINT` active le mode « path-style ».

## 5. IA et narration (facultatif)
Voir [INTEGRATIONS.md](INTEGRATIONS.md). Ajouter les clés dans Render puis redéployer ; l'état apparaît immédiatement dans `/etat-des-services`.

## Exécution locale « comme en production »
```bash
npm run build && npm run db:migrate && npm start
```

## Opérations
- Sauvegardes : activer les sauvegardes de la base Render (plan payant) ou un `pg_dump` planifié.
- Journaux : erreurs serveur dans les logs Render (`[stripe] webhook`, erreurs d'IA).
- Rotation de clés : modifier la variable dans Render puis redéployer.
