import type { Locale } from "@/lib/i18n/locales";

/** Narration audio via ElevenLabs. Une voix par langue (variables ELEVENLABS_VOICE_*). */
export function narrationConfigured(): boolean {
  return Boolean(process.env.ELEVENLABS_API_KEY);
}

export async function synthesize(text: string, locale: Locale): Promise<Buffer> {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error("Narration non configurée");
  const voice =
    (locale === "ht" && process.env.ELEVENLABS_VOICE_HT) ||
    (locale === "en" && process.env.ELEVENLABS_VOICE_EN) ||
    (locale === "fr" && process.env.ELEVENLABS_VOICE_FR) ||
    process.env.ELEVENLABS_VOICE_DEFAULT;
  if (!voice) throw new Error("Aucune voix ElevenLabs configurée pour cette langue");
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voice)}?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "content-type": "application/json", "xi-api-key": key, accept: "audio/mpeg" },
    body: JSON.stringify({ text, model_id: process.env.ELEVENLABS_MODEL || "eleven_multilingual_v2" }),
  });
  if (!res.ok) throw new Error(`Narration : erreur ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}
