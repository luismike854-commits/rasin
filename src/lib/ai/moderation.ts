/**
 * Modération des textes générés. Deux couches :
 *  1. un filtre local toujours actif (liste de termes inadaptés aux enfants, FR/EN/HT) ;
 *  2. l'API de modération OpenAI, si OPENAI_API_KEY est configurée.
 * Un texte signalé n'est jamais montré à l'enfant : le livre retombe sur le texte rédigé.
 */
const BLOCKLIST = [
  // violence / armes / mort explicite
  "tuer", "meurtre", "sang", "fusil", "pistolet", "couteau", "kill", "murder", "blood", "gun", "knife", "touye", "san koule", "zam",
  // contenus adultes
  "sexe", "sexy", "nu", "nude", "sex", "drogue", "drug", "alcool", "alcohol", "bière", "beer", "tafya", "kleren",
  // vocabulaire injurieux courant
  "idiot", "stupide", "stupid", "imbécile",
  // incitations à partager des données personnelles
  "adresse e-mail", "numéro de téléphone", "phone number", "home address", "mot de passe", "password",
];

export type ModerationResult = { flagged: boolean; provider: string; reasons: string[] };

export function localModeration(text: string): ModerationResult {
  const lower = ` ${text.toLowerCase()} `;
  const reasons = BLOCKLIST.filter((w) => new RegExp(`[^\\p{L}]${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[^\\p{L}]`, "u").test(lower));
  return { flagged: reasons.length > 0, provider: "local", reasons };
}

export async function moderateText(text: string): Promise<ModerationResult> {
  const local = localModeration(text);
  if (local.flagged) return local;
  const key = process.env.OPENAI_API_KEY;
  if (!key) return local;
  try {
    const res = await fetch("https://api.openai.com/v1/moderations", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: "omni-moderation-latest", input: text }),
    });
    if (!res.ok) throw new Error(`moderation ${res.status}`);
    const data = (await res.json()) as { results: { flagged: boolean; categories: Record<string, boolean> }[] };
    const r = data.results[0];
    return { flagged: r.flagged, provider: "openai", reasons: Object.entries(r.categories).filter(([, v]) => v).map(([k]) => k) };
  } catch {
    // En cas d'indisponibilité du service, on refuse par prudence le contenu généré.
    return { flagged: true, provider: "openai-unavailable", reasons: ["moderation_unavailable"] };
  }
}
