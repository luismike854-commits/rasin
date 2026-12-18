import { z } from "zod";
import { LOCALES, type Locale } from "@/lib/i18n/locales";
import { MAGIC_OBJECTS, PLACES, POWERS, ageBandFor, lengthCredits } from "@/lib/content/options";
import type { BookContent, BookLength, BookSelections, HeroInput, ReferenceSheet } from "@/lib/content/types";
import { assembleBook } from "@/lib/engine/assemble";
import { adaptBookWithAI, StoryAIUnavailable } from "@/lib/ai/story";
import { localModeration } from "@/lib/ai/moderation";
import { HttpError, type User } from "./auth";
import { getStory, listCulture } from "./catalog";
import { one, query, tx } from "./db";
import { spendCredits } from "./credits";

export const createBookSchema = z.object({
  heroId: z.string().uuid(),
  storySlug: z.string().min(1),
  locale: z.enum(LOCALES),
  length: z.enum(["short", "medium", "long"]),
  mode: z.enum(["demo", "ai"]).default("demo"),
  selections: z.object({
    missionId: z.string().min(1),
    powerId: z.enum(POWERS.map((p) => p.id) as [string, ...string[]]),
    objectId: z.enum(MAGIC_OBJECTS.map((o) => o.id) as [string, ...string[]]),
    placeId: z.enum(PLACES.map((p) => p.id) as [string, ...string[]]),
  }),
});

export const AI_SURCHARGE = 1;

export type HeroRow = {
  id: string; user_id: string; child_id: string | null; name: string; age: number;
  appearance: HeroInput["appearance"]; personality: string; talents: string[]; companion: string; reference_sheet: ReferenceSheet;
};

export function heroToInput(h: HeroRow): HeroInput {
  return { name: h.name, age: h.age, appearance: h.appearance, personality: h.personality, talents: h.talents, companion: h.companion };
}

/** Coût d'un livre : le tout premier livre d'un compte est offert (formule Découverte). */
export async function bookCost(userId: string, length: BookLength, mode: "demo" | "ai"): Promise<{ cost: number; free: boolean }> {
  const used = await one("SELECT 1 FROM credit_ledger WHERE user_id = $1 AND reason = 'free_first_story'", [userId]);
  const surcharge = mode === "ai" ? AI_SURCHARGE : 0;
  if (!used && length !== "long") return { cost: surcharge, free: true };
  return { cost: lengthCredits(length) + surcharge, free: false };
}

export async function createBook(user: User, input: z.infer<typeof createBookSchema>) {
  const hero = await one<HeroRow>("SELECT * FROM heroes WHERE id = $1 AND user_id = $2", [input.heroId, user.id]);
  if (!hero) throw new HttpError(404, "hero_not_found", "Héros introuvable");
  const story = await getStory(input.storySlug);
  if (!story) throw new HttpError(404, "story_not_found", "Aventure introuvable");
  if (!story.missions.some((m) => m.id === input.selections.missionId)) throw new HttpError(400, "invalid_mission", "Mission invalide");

  const heroInput = heroToInput(hero);
  const culture = await listCulture();
  let content: BookContent = assembleBook({
    story, hero: heroInput, selections: input.selections as BookSelections, locale: input.locale as Locale, length: input.length, culture,
  });

  let mode: "demo" | "ai" = "demo";
  let warning: string | undefined;
  const moderationLog: { id: string; flagged: boolean; provider: string }[] = [];
  if (input.mode === "ai") {
    try {
      const res = await adaptBookWithAI({ book: content, hero: heroInput, ageBand: ageBandFor(hero.age), locale: input.locale as Locale });
      content = res.book;
      moderationLog.push(...res.moderated);
      mode = "ai";
    } catch (e) {
      if (!(e instanceof StoryAIUnavailable)) throw e;
      warning = `Génération IA indisponible (${e.message}). Le livre a été créé avec les textes rédigés de RÈVORA, sans supplément.`;
    }
  } else {
    // Contrôle de sécurité aussi sur les textes assemblés (prénoms saisis, contenus importés…)
    const flagged = content.pages.filter((p) => localModeration(p.text).flagged);
    if (flagged.length) throw new HttpError(422, "moderation", "Le contenu a été bloqué par la modération.");
  }

  const { cost, free } = await bookCost(user.id, input.length, mode);
  const book = await tx(async (client) => {
    if (free) {
      const { rows } = await client.query(
        "INSERT INTO credit_ledger(user_id, delta, reason, ref) VALUES ($1, 0, 'free_first_story', $2) ON CONFLICT DO NOTHING RETURNING id",
        [user.id, user.id]
      );
      if (!rows.length) throw new HttpError(409, "retry", "Veuillez réessayer.");
    }
    const { rows } = await client.query<{ id: string }>(
      `INSERT INTO books(user_id, child_id, hero_id, story_slug, locale, length, title, selections, hero_snapshot, content, generation_mode, credits_spent)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING id`,
      [user.id, hero.child_id, hero.id, story.slug, input.locale, input.length, content.title, JSON.stringify(input.selections),
        JSON.stringify({ ...heroInput, referenceSheet: hero.reference_sheet }), JSON.stringify(content), mode, cost]
    );
    // Référence = identifiant du livre (unique) pour l'idempotence du grand livre.
    await spendCredits(client, user.id, cost, "book", rows[0].id);
    for (const m of moderationLog) {
      await client.query("INSERT INTO moderation_events(book_id, target, provider, flagged) VALUES ($1,$2,$3,$4)", [rows[0].id, m.id, m.provider, m.flagged]);
    }
    return rows[0];
  });
  return { id: book.id, mode, cost, warning };
}

export type BookRow = {
  id: string; user_id: string; child_id: string | null; hero_id: string | null; story_slug: string; locale: Locale; length: BookLength;
  title: string; selections: BookSelections; hero_snapshot: HeroInput & { referenceSheet: ReferenceSheet }; content: BookContent;
  progress: { path: string[]; decisions: Record<string, string>; pageIndex?: number; finished?: boolean };
  generation_mode: "demo" | "ai"; status: string; credits_spent: number; created_at: string; updated_at: string;
};

export async function getOwnedBook(userId: string, bookId: string): Promise<BookRow> {
  if (!/^[0-9a-f-]{36}$/i.test(bookId)) throw new HttpError(404, "not_found", "Livre introuvable");
  const book = await one<BookRow>("SELECT * FROM books WHERE id = $1 AND user_id = $2", [bookId, userId]);
  if (!book) throw new HttpError(404, "not_found", "Livre introuvable");
  return book;
}

export async function listBooks(userId: string) {
  return query<Pick<BookRow, "id" | "title" | "story_slug" | "locale" | "length" | "progress" | "generation_mode" | "created_at" | "hero_snapshot" | "child_id" | "status"> & { cover_scene: string; theme: BookContent["theme"] }>(
    `SELECT id, title, story_slug, locale, length, progress, generation_mode, created_at, hero_snapshot, child_id, status,
            content->>'coverScene' AS cover_scene, content->'theme' AS theme
       FROM books WHERE user_id = $1 ORDER BY updated_at DESC`,
    [userId]
  );
}
