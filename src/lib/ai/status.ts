/**
 * État des intégrations externes. Calculé côté serveur uniquement : aucune clé n'est
 * jamais envoyée au navigateur, seulement un booléen « configuré / non configuré ».
 */
export type IntegrationKey = "story" | "translation" | "images" | "narration" | "moderation" | "payments" | "storage" | "database";

export type IntegrationStatus = {
  key: IntegrationKey;
  configured: boolean;
  provider: string;
  mode?: "test" | "live";
  note?: string;
};

const has = (v?: string) => Boolean(v && v.trim());

export function integrationStatus(): IntegrationStatus[] {
  const env = process.env;
  const stripeKey = env.STRIPE_SECRET_KEY ?? "";
  return [
    { key: "database", configured: has(env.DATABASE_URL), provider: "PostgreSQL" },
    {
      key: "story", configured: has(env.ANTHROPIC_API_KEY), provider: `Anthropic Claude (${env.AI_STORY_MODEL || "claude-opus-5-5"})`,
      note: "Adapte le texte des aventures à l'âge et au héros. Sans clé : moteur de démonstration (textes rédigés, sans IA).",
    },
    {
      key: "translation", configured: has(env.ANTHROPIC_API_KEY), provider: "Anthropic Claude",
      note: "Les 6 aventures sont déjà rédigées en kreyòl, français et anglais. La traduction IA ne sert qu'aux contenus générés.",
    },
    {
      key: "images", configured: has(env.OPENAI_API_KEY) && env.AI_IMAGES_ENABLED === "true", provider: `OpenAI Images (${env.AI_IMAGE_MODEL || "gpt-image-1"})`,
      note: "Sans clé : illustrations vectorielles RÈVORA dessinées à partir de la fiche de référence du héros.",
    },
    {
      key: "narration", configured: has(env.ELEVENLABS_API_KEY), provider: "ElevenLabs",
      note: "Sans clé : narration désactivée côté serveur ; le lecteur propose la voix de synthèse du navigateur, signalée comme telle.",
    },
    {
      key: "moderation", configured: has(env.OPENAI_API_KEY), provider: "Filtre local + OpenAI Moderation",
      note: "Le filtre local RÈVORA est toujours actif. L'API de modération externe s'ajoute lorsqu'elle est configurée.",
    },
    {
      key: "payments", configured: has(stripeKey) && has(env.STRIPE_WEBHOOK_SECRET), provider: "Stripe",
      mode: stripeKey.startsWith("sk_live_") ? "live" : "test",
      note: stripeKey.startsWith("sk_live_") && env.STRIPE_LIVE_ENABLED !== "true"
        ? "Clé live détectée mais STRIPE_LIVE_ENABLED n'est pas à true : les paiements réels restent bloqués."
        : undefined,
    },
    {
      key: "storage", configured: has(env.S3_BUCKET) && has(env.S3_ACCESS_KEY_ID), provider: has(env.S3_BUCKET) ? `S3 (${env.S3_BUCKET})` : "Disque local (développement)",
      note: "Utilisé pour les illustrations IA (formule Famille) et pour garder l'audio de la narration déjà produit (une page déjà écoutée ne consomme plus de caractères ElevenLabs). Sans S3 : disque local, effacé à chaque déploiement sur Render.",
    },
  ];
}

export function isConfigured(key: IntegrationKey): boolean {
  return integrationStatus().find((s) => s.key === key)?.configured ?? false;
}
