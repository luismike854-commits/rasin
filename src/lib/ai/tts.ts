import { createHash } from "node:crypto";
import type { Locale } from "@/lib/i18n/locales";
import { getObject, putObject } from "@/lib/server/storage";

/** Narration audio via ElevenLabs. Une voix par langue (variables ELEVENLABS_VOICE_*). */
export function narrationConfigured(): boolean {
  return Boolean(process.env.ELEVENLABS_API_KEY);
}

/** Erreur attendue (voix absente, quota, service en panne) : le lecteur bascule sur la voix du navigateur. */
export class NarrationUnavailable extends Error {}

export function voiceFor(locale: Locale): string | undefined {
  return (
    (locale === "ht" && process.env.ELEVENLABS_VOICE_HT) ||
    (locale === "en" && process.env.ELEVENLABS_VOICE_EN) ||
    (locale === "fr" && process.env.ELEVENLABS_VOICE_FR) ||
    process.env.ELEVENLABS_VOICE_DEFAULT ||
    undefined
  );
}

function model(): string {
  return process.env.ELEVENLABS_MODEL || "eleven_multilingual_v2";
}

/** Clé de cache : change si le texte, la voix ou le modèle changent. */
export function narrationCacheKey(bookId: string, text: string, voice: string): string {
  const hash = createHash("sha256").update(`${model()}\n${voice}\n${text}`).digest("hex").slice(0, 32);
  return `books/${bookId}/audio/${hash}.mp3`;
}

async function synthesize(text: string, voice: string): Promise<Buffer> {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voice)}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "content-type": "application/json", "xi-api-key": process.env.ELEVENLABS_API_KEY!, accept: "audio/mpeg" },
    body: JSON.stringify({ text, model_id: model() }),
  }).catch(() => null);
  if (!res) throw new NarrationUnavailable("Service de narration injoignable");
  if (!res.ok) throw new NarrationUnavailable(`Service de narration : erreur ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

/**
 * Audio d'un passage d'un livre. Réutilise l'audio déjà produit (stockage S3, ou disque local en développement)
 * pour ne pas consommer de caractères ElevenLabs à chaque écoute.
 */
export async function narrate(bookId: string, text: string, locale: Locale): Promise<{ audio: Buffer; cached: boolean }> {
  if (!narrationConfigured()) throw new NarrationUnavailable("Narration non configurée");
  const voice = voiceFor(locale);
  if (!voice) throw new NarrationUnavailable(`Aucune voix ElevenLabs configurée pour la langue « ${locale} »`);
  const key = narrationCacheKey(bookId, text, voice);
  const cached = await getObject(key);
  if (cached) return { audio: cached, cached: true };
  const audio = await synthesize(text, voice);
  try {
    await putObject(key, audio, "audio/mpeg");
  } catch (e) {
    console.error("[tts] mise en cache impossible", e);
  }
  return { audio, cached: false };
}
