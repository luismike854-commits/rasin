import type { HeroInput, SceneKey } from "@/lib/content/types";
import { heroVisualPrompt } from "@/lib/engine/hero";
import { putObject } from "@/lib/server/storage";

/**
 * Génération d'illustrations (optionnelle), via l'API Images d'OpenAI.
 * Activée seulement si OPENAI_API_KEY et AI_IMAGES_ENABLED=true sont définis.
 *
 * Données transmises : la description visuelle du héros (apparence, âge, compagnon), le décor,
 * et un extrait de la page dont le prénom de l'enfant est retiré. Jamais le prénom ni l'e-mail.
 */
const SCENE_PROMPTS: Partial<Record<SceneKey, string>> = {
  "taptap-street": "a brightly hand-painted Haitian tap-tap bus parked on a Port-au-Prince street at night",
  "taptap-sky": "a hand-painted Haitian tap-tap flying among stars above the bay of Port-au-Prince",
  "citadel-mountain": "the Citadelle Laferrière fortress on a green mountaintop in northern Haiti, clouds around it",
  "mango-tree": "a huge old mango tree in a Haitian family lakou at dusk, glowing mangoes like lanterns",
  "noailles-workshop": "a Haitian cut-metal art workshop in Noailles, sculptures of birds made from flattened oil drums",
  "gingerbread-night": "a Haitian Gingerbread house with steep roof, veranda and wooden lacework, under the moon",
  "blank-book": "a glowing blank book in a cozy Port-au-Prince bookshop",
  "future-city": "a hopeful futuristic Haitian city with solar tap-taps and hanging gardens",
};

export class IllustrationError extends Error {}

export function imagesConfigured(): boolean {
  return Boolean(process.env.OPENAI_API_KEY) && process.env.AI_IMAGES_ENABLED === "true";
}

/** Retire le prénom du héros d'un texte (toutes les occurrences, sans tenir compte de la casse). */
export function stripName(text: string, name: string): string {
  const n = name.trim();
  if (!n) return text;
  const escaped = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(new RegExp(`(?<![\\p{L}])${escaped}(?![\\p{L}])`, "giu"), "the hero");
}

export function illustrationPrompt(opts: { hero: Pick<HeroInput, "name" | "age" | "appearance" | "companion">; scene: SceneKey; pageText: string }): string {
  return [
    heroVisualPrompt(opts.hero),
    `Scene: ${SCENE_PROMPTS[opts.scene] ?? opts.scene.replace(/-/g, " ")}.`,
    `Moment of the story: ${stripName(opts.pageText, opts.hero.name).slice(0, 400)}`,
    "Palette: night blue #17152D, imaginary violet #6950B5, starry gold #E2BC7B, cream #F5E7CF, turquoise #4A9B98. Magical, warm, cinematic, premium picture-book painting. Respectful, joyful depiction of Haiti. Gentle and suitable for young children. No text, no logos.",
  ].join("\n");
}

export async function generateIllustration(opts: {
  bookId: string; pageId: string; scene: SceneKey; pageText: string; hero: Pick<HeroInput, "name" | "age" | "appearance" | "companion">;
}): Promise<string> {
  if (!imagesConfigured()) throw new IllustrationError("Génération d'illustrations non configurée");
  const res = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({ model: process.env.AI_IMAGE_MODEL || "gpt-image-1", prompt: illustrationPrompt(opts), size: "1536x1024", n: 1 }),
  }).catch(() => null);
  if (!res) throw new IllustrationError("Service d'illustration injoignable");
  if (!res.ok) throw new IllustrationError(`Service d'illustration : erreur ${res.status}`);
  const data = (await res.json().catch(() => null)) as { data?: { b64_json?: string }[] } | null;
  const b64 = data?.data?.[0]?.b64_json;
  if (!b64) throw new IllustrationError("Aucune image reçue");
  const objectKey = `books/${opts.bookId}/${opts.pageId}.png`;
  await putObject(objectKey, Buffer.from(b64, "base64"), "image/png");
  // Paramètre de version : une image régénérée n'est pas servie depuis le cache du navigateur.
  return `/api/files/${objectKey}?v=${Date.now().toString(36)}`;
}
