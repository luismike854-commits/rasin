import { randomUUID } from "node:crypto";
import { HttpError, requireParentUnlocked } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query, tx } from "@/lib/server/db";
import { getOwnedBook } from "@/lib/server/books";
import { currentPlan, spendCredits } from "@/lib/server/credits";
import { generateIllustration } from "@/lib/ai/image";
import { isConfigured } from "@/lib/ai/status";

const COST = 2;

/** Génère des illustrations IA pour toutes les pages (formule Famille, service configuré). */
export const POST = handler(async (_req: Request, ctx: { params: Promise<{ id: string }> }) => {
  const user = await requireParentUnlocked();
  if (!isConfigured("images")) throw new HttpError(503, "not_configured", "La génération d'illustrations n'est pas configurée.");
  const { plan } = await currentPlan(user.id);
  if (!plan.data.aiIllustrations) throw new HttpError(403, "plan", "Disponible avec la formule Famille.");
  const book = await getOwnedBook(user.id, (await ctx.params).id);
  await tx((c) => spendCredits(c, user.id, COST, "ai_illustrations", `${book.id}:${randomUUID()}`));
  const pages = [];
  for (const p of book.content.pages) {
    try {
      const imageUrl = await generateIllustration({ bookId: book.id, pageId: p.id, scene: p.scene, pageText: p.text, sheet: book.hero_snapshot.referenceSheet });
      pages.push({ ...p, imageUrl });
    } catch {
      pages.push(p);
    }
  }
  await query("UPDATE books SET content = jsonb_set(content, '{pages}', $1::jsonb), updated_at = now() WHERE id = $2", [JSON.stringify(pages), book.id]);
  return ok({ ok: true });
});
