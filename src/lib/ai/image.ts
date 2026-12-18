import type { ReferenceSheet, SceneKey } from "@/lib/content/types";
import { putObject } from "@/lib/server/storage";

/**
 * Génération d'illustrations (optionnelle). Chaque requête commence par la fiche de référence
 * du héros (`promptEn`) pour maintenir son apparence d'une page à l'autre.
 * Activée seulement si OPENAI_API_KEY et AI_IMAGES_ENABLED=true sont définis.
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

export async function generateIllustration(opts: { bookId: string; pageId: string; scene: SceneKey; pageText: string; sheet: ReferenceSheet }): Promise<string> {
  const key = process.env.OPENAI_API_KEY;
  if (!key || process.env.AI_IMAGES_ENABLED !== "true") throw new Error("Génération d'illustrations non configurée");
  const prompt = [
    opts.sheet.promptEn,
    `Scene: ${SCENE_PROMPTS[opts.scene] ?? opts.scene.replace(/-/g, " ")}.`,
    `Moment of the story: ${opts.pageText.slice(0, 400)}`,
    "Palette: night blue #17152D, imaginary violet #6950B5, starry gold #E2BC7B, cream #F5E7CF, turquoise #4A9B98. Magical, warm, cinematic, premium picture-book painting. Respectful, joyful depiction of Haiti. No text, no logos.",
  ].join("\n");
  const res = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({ model: process.env.AI_IMAGE_MODEL || "gpt-image-1", prompt, size: "1536x1024", n: 1 }),
  });
  if (!res.ok) throw new Error(`Service d'illustration : erreur ${res.status}`);
  const data = (await res.json()) as { data: { b64_json?: string }[] };
  const b64 = data.data[0]?.b64_json;
  if (!b64) throw new Error("Aucune image reçue");
  const objectKey = `books/${opts.bookId}/${opts.pageId}.png`;
  await putObject(objectKey, Buffer.from(b64, "base64"), "image/png");
  return `/api/files/${objectKey}`;
}
