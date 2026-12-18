import type { PoolClient } from "pg";
import { generateIllustration, IllustrationError, imagesConfigured } from "@/lib/ai/image";
import type { BookContent } from "@/lib/content/types";
import { HttpError, type User } from "./auth";
import { getOwnedBook } from "./books";
import { currentPlan, grantCredits, spendCredits } from "./credits";
import { one, query, tx } from "./db";

/** Prix d'une génération complète. Compléter les pages manquantes d'un livre déjà payé est gratuit. */
export const ILLUSTRATION_CREDITS = 2;
/** Au-delà, une génération sans nouvelle progression est considérée comme interrompue (redémarrage du serveur…). */
const STALE_MS = 10 * 60 * 1000;

export type IllustrationJob = {
  id: string; book_id: string; user_id: string; status: "queued" | "running" | "done" | "partial" | "failed";
  total: number; done: number; failed: number; credits: number; refunded: boolean; error: string | null;
  created_at: string; updated_at: string;
};

/** Pages sans illustration (les illustrations masquées après un signalement ne sont pas régénérées). */
export function pagesToIllustrate(content: BookContent): string[] {
  return content.pages.filter((p) => !p.imageUrl && !p.hiddenImageUrl).map((p) => p.id);
}

async function hasPaidJob(bookId: string): Promise<boolean> {
  return Boolean(await one("SELECT 1 FROM illustration_jobs WHERE book_id = $1 AND credits > 0 AND NOT refunded", [bookId]));
}

/** Ce que le parent verra avant de lancer la génération. */
export async function illustrationOffer(user: User, bookId: string) {
  const book = await getOwnedBook(user.id, bookId);
  const { plan } = await currentPlan(user.id);
  const missing = pagesToIllustrate(book.content).length;
  const free = await hasPaidJob(book.id);
  return {
    configured: imagesConfigured(),
    planAllowed: Boolean(plan.data.aiIllustrations),
    missing,
    cost: free ? 0 : ILLUSTRATION_CREDITS,
    job: await latestJob(book.id),
  };
}

/** Termine une génération : statut final et, si aucune image n'a été produite, remboursement des crédits. */
async function finalize(c: PoolClient, job: IllustrationJob, done: number, failed: number, error: string | null): Promise<void> {
  const status = done === 0 ? "failed" : done < job.total ? "partial" : "done";
  let refunded = false;
  if (done === 0 && job.credits > 0) {
    refunded = await grantCredits(job.user_id, job.credits, "ai_illustrations_refund", job.id, c);
  }
  await c.query(
    "UPDATE illustration_jobs SET status = $2, done = $3, failed = $4, error = $5, refunded = refunded OR $6, updated_at = now() WHERE id = $1",
    [job.id, status, done, failed, error, refunded]
  );
}

export async function latestJob(bookId: string): Promise<IllustrationJob | null> {
  const job = await one<IllustrationJob>("SELECT * FROM illustration_jobs WHERE book_id = $1 ORDER BY created_at DESC LIMIT 1", [bookId]);
  if (job && (job.status === "queued" || job.status === "running") && Date.now() - new Date(job.updated_at).getTime() > STALE_MS) {
    await tx(async (c) => {
      const { rows } = await c.query<IllustrationJob>("SELECT * FROM illustration_jobs WHERE id = $1 FOR UPDATE", [job.id]);
      const j = rows[0];
      if (j.status === "queued" || j.status === "running") await finalize(c, j, j.done, j.total - j.done, "Génération interrompue");
    });
    return one<IllustrationJob>("SELECT * FROM illustration_jobs WHERE id = $1", [job.id]);
  }
  return job;
}

/** Crée la génération et débite les crédits. Le travail lui-même est fait par `runIllustrationJob`, en arrière-plan. */
export async function startIllustrationJob(user: User, bookId: string): Promise<IllustrationJob> {
  if (!imagesConfigured()) throw new HttpError(503, "not_configured", "La génération d'illustrations n'est pas configurée.");
  const { plan } = await currentPlan(user.id);
  if (!plan.data.aiIllustrations) throw new HttpError(403, "plan", "Les illustrations IA ne sont pas incluses dans votre formule.");
  const book = await getOwnedBook(user.id, bookId);
  const missing = pagesToIllustrate(book.content);
  if (!missing.length) throw new HttpError(409, "complete", "Toutes les pages sont déjà illustrées.");
  await latestJob(book.id); // clôt une éventuelle génération interrompue
  const credits = (await hasPaidJob(book.id)) ? 0 : ILLUSTRATION_CREDITS;
  try {
    return await tx(async (c) => {
      const { rows } = await c.query<IllustrationJob>(
        "INSERT INTO illustration_jobs(book_id, user_id, total, credits) VALUES ($1,$2,$3,$4) RETURNING *",
        [book.id, user.id, missing.length, credits]
      );
      await spendCredits(c, user.id, credits, "ai_illustrations", rows[0].id);
      return rows[0];
    });
  } catch (e) {
    if ((e as { code?: string }).code === "23505") throw new HttpError(409, "running", "Une génération est déjà en cours pour ce livre.");
    throw e;
  }
}

/** Génère les illustrations manquantes, page par page, en enregistrant la progression. */
export async function runIllustrationJob(jobId: string): Promise<void> {
  const job = await one<IllustrationJob>("UPDATE illustration_jobs SET status = 'running', updated_at = now() WHERE id = $1 AND status = 'queued' RETURNING *", [jobId]);
  if (!job) return;
  const book = await one<{ content: BookContent; hero_snapshot: { name: string; age: number; appearance: never; companion: string } }>(
    "SELECT content, hero_snapshot FROM books WHERE id = $1", [job.book_id]
  );
  let done = 0, failed = 0, lastError: string | null = null;
  const pages = book ? pagesToIllustrate(book.content) : [];
  for (const pageId of pages) {
    const page = book!.content.pages.find((p) => p.id === pageId)!;
    try {
      const url = await generateIllustration({ bookId: job.book_id, pageId, scene: page.scene, pageText: page.text, hero: book!.hero_snapshot });
      // Mise à jour de la seule page concernée (pas d'écrasement du reste du livre).
      await query(
        `UPDATE books SET content = jsonb_set(content, ARRAY['pages', (
           SELECT (i - 1)::text FROM jsonb_array_elements(content->'pages') WITH ORDINALITY AS e(p, i) WHERE p->>'id' = $2
         )], (SELECT p FROM jsonb_array_elements(content->'pages') AS e(p) WHERE p->>'id' = $2) || jsonb_build_object('imageUrl', $3::text)),
         updated_at = now()
         WHERE id = $1`,
        [job.book_id, pageId, url]
      );
      done++;
    } catch (e) {
      failed++;
      lastError = e instanceof IllustrationError ? e.message : "Erreur inattendue";
      if (!(e instanceof IllustrationError)) console.error("[illustrations]", e);
    }
    await query("UPDATE illustration_jobs SET done = $2, failed = $3, updated_at = now() WHERE id = $1", [job.id, done, failed]);
  }
  await tx(async (c) => {
    const { rows } = await c.query<IllustrationJob>("SELECT * FROM illustration_jobs WHERE id = $1 FOR UPDATE", [job.id]);
    if (rows[0]) await finalize(c, { ...rows[0], total: pages.length || rows[0].total }, done, failed, lastError);
  });
}

/** Masque l'illustration d'une page (après un signalement) en la gardant pour la revue de l'équipe. */
export async function hidePageImage(bookId: string, pageId: string): Promise<boolean> {
  const rows = await query(
    `UPDATE books SET content = jsonb_set(content, '{pages}', (
       SELECT jsonb_agg(CASE WHEN p->>'id' = $2 AND p ? 'imageUrl'
         THEN (p - 'imageUrl') || jsonb_build_object('hiddenImageUrl', p->'imageUrl') ELSE p END ORDER BY i)
       FROM jsonb_array_elements(content->'pages') WITH ORDINALITY AS e(p, i)))
     WHERE id = $1 AND EXISTS (SELECT 1 FROM jsonb_array_elements(content->'pages') AS e(p) WHERE p->>'id' = $2 AND p ? 'imageUrl')
     RETURNING id`,
    [bookId, pageId]
  );
  return rows.length > 0;
}

/** Rétablit une illustration masquée (décision de l'équipe après revue). */
export async function restorePageImage(bookId: string, pageId: string): Promise<boolean> {
  const rows = await query(
    `UPDATE books SET content = jsonb_set(content, '{pages}', (
       SELECT jsonb_agg(CASE WHEN p->>'id' = $2 AND p ? 'hiddenImageUrl'
         THEN (p - 'hiddenImageUrl') || jsonb_build_object('imageUrl', p->'hiddenImageUrl') ELSE p END ORDER BY i)
       FROM jsonb_array_elements(content->'pages') WITH ORDINALITY AS e(p, i)))
     WHERE id = $1 AND EXISTS (SELECT 1 FROM jsonb_array_elements(content->'pages') AS e(p) WHERE p->>'id' = $2 AND p ? 'hiddenImageUrl')
     RETURNING id`,
    [bookId, pageId]
  );
  return rows.length > 0;
}
