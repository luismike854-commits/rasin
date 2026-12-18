import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { LOCALE_META, type Locale } from "@/lib/i18n/locales";
import type { AgeBand, BookContent, HeroInput } from "@/lib/content/types";
import { moderateText } from "./moderation";

/**
 * Adaptation IA d'un livre déjà assemblé.
 *
 * Choix d'architecture : l'IA ne réinvente pas la structure (pages, choix, fins) ni les faits
 * culturels — ceux-ci viennent du catalogue rédigé et de la base documentaire validée.
 * Elle réécrit uniquement le texte de chaque page pour l'adapter à l'âge, à la personnalité
 * du héros et à la langue, en conservant décors, lieux réels et noms propres.
 * Chaque texte produit est modéré ; en cas de problème, le texte rédigé est conservé.
 */

const PageRewrite = z.object({
  pages: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
      choicePrompt: z.string().nullable(),
      optionLabels: z.array(z.object({ id: z.string(), label: z.string() })).nullable(),
      echoes: z.array(z.object({ key: z.string(), text: z.string() })).nullable(),
    })
  ),
});

const AGE_GUIDE: Record<AgeBand, string> = {
  "3-5": "very short sentences (max ~10 words), simple vocabulary, gentle repetition and sound words, 35-55 words per page",
  "6-8": "short clear sentences, a few rich words explained by context, 50-75 words per page",
  "9-12": "richer vocabulary, sensory details, a touch of humor and suspense, 70-110 words per page",
};

export class StoryAIUnavailable extends Error {}

export async function adaptBookWithAI(params: {
  book: BookContent;
  hero: HeroInput;
  ageBand: AgeBand;
  locale: Locale;
}): Promise<{ book: BookContent; moderated: { id: string; flagged: boolean; provider: string }[] }> {
  if (!process.env.ANTHROPIC_API_KEY) throw new StoryAIUnavailable("ANTHROPIC_API_KEY non configurée");
  const client = new Anthropic();
  const { book, hero, ageBand, locale } = params;
  const language = LOCALE_META[locale].label;

  const system = [
    "You are the senior children's-book writer of RÈVORA, a publisher of illustrated interactive books rooted in the Haitian marvelous.",
    "You rewrite existing pages of a book; you never change its structure, its decisions, its endings, or any real-world fact.",
    "Rules:",
    "- Keep every page id, keep every choice option id, keep the same plot beats, places, characters and proper nouns.",
    "- Real Haitian places, objects and traditions must stay accurate; never add new historical or cultural claims.",
    "- Never mention or depict Vodou ceremonies or spirits, violence, weapons, fear-inducing imagery, romance, brands, or personal data.",
    "- Show Haiti as creative, warm, diverse and inspiring; no poverty clichés or stereotypes.",
    "- Avoid gendered pronouns for the hero: repeat the hero's name instead.",
    `- Write in ${language}. ${locale === "ht" ? "Use the official Haitian Creole orthography (IPN/Akademi Kreyòl Ayisyen), natural spoken Kreyòl, not calqued French." : ""}`,
    `- Target reading level: ${AGE_GUIDE[ageBand]}.`,
  ].join("\n");

  const payload = {
    title: book.title,
    hero: { name: hero.name, age: hero.age, personality: hero.personality, talents: hero.talents },
    pages: book.pages.map((p) => ({
      id: p.id,
      text: p.text,
      choicePrompt: p.choice?.prompt ?? null,
      options: p.choice?.options.map((o) => ({ id: o.id, label: o.label })) ?? null,
      echoes: p.echoes ? Object.entries(p.echoes).map(([key, text]) => ({ key, text })) : null,
    })),
  };

  let parsed: z.infer<typeof PageRewrite> | null;
  try {
    const response = await client.messages.parse({
      model: process.env.AI_STORY_MODEL || "claude-opus-5-5",
      max_tokens: 16000,
      output_config: { effort: "medium", format: zodOutputFormat(PageRewrite) },
      system,
      messages: [
        {
          role: "user",
          content: `Rewrite every page of this book for ${hero.name} (age ${hero.age}). Return all pages, same ids, same option ids, same echo keys.\n\n${JSON.stringify(payload)}`,
        },
      ],
    });
    if (response.stop_reason === "refusal") throw new StoryAIUnavailable("Le modèle a refusé la demande");
    parsed = response.parsed_output;
  } catch (e) {
    if (e instanceof StoryAIUnavailable) throw e;
    if (e instanceof Anthropic.AuthenticationError) throw new StoryAIUnavailable("Clé Anthropic invalide");
    if (e instanceof Anthropic.RateLimitError) throw new StoryAIUnavailable("Limite de débit atteinte, réessayez plus tard");
    if (e instanceof Anthropic.APIError) throw new StoryAIUnavailable(`Erreur API (${e.status})`);
    throw new StoryAIUnavailable("Service de génération indisponible");
  }
  if (!parsed) throw new StoryAIUnavailable("Réponse illisible");

  const byId = new Map(parsed.pages.map((p) => [p.id, p]));
  const moderated: { id: string; flagged: boolean; provider: string }[] = [];
  const pages = await Promise.all(
    book.pages.map(async (page) => {
      const rw = byId.get(page.id);
      if (!rw || !rw.text.trim()) return page;
      const combined = [rw.text, rw.choicePrompt ?? "", ...(rw.optionLabels?.map((o) => o.label) ?? []), ...(rw.echoes?.map((e) => e.text) ?? [])].join("\n");
      const m = await moderateText(combined);
      moderated.push({ id: page.id, flagged: m.flagged, provider: m.provider });
      if (m.flagged) return page; // repli sur le texte rédigé
      const next = { ...page, text: rw.text };
      if (page.choice) {
        next.choice = {
          ...page.choice,
          prompt: rw.choicePrompt || page.choice.prompt,
          options: page.choice.options.map((o) => ({ ...o, label: rw.optionLabels?.find((x) => x.id === o.id)?.label || o.label })),
        };
      }
      if (page.echoes) {
        next.echoes = Object.fromEntries(
          Object.entries(page.echoes).map(([k, v]) => [k, rw.echoes?.find((e) => e.key === k)?.text || v])
        );
      }
      return next;
    })
  );
  return { book: { ...book, pages }, moderated };
}
