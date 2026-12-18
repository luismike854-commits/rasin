import { requireParentUnlocked } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { tx } from "@/lib/server/db";
import { getOwnedBook } from "@/lib/server/books";
import { spendCredits } from "@/lib/server/credits";
import { PDF_EXPORT_CREDIT_COST } from "@/lib/content/plans";

/** Débloque l'export PDF d'un livre (formule Découverte) : 1 crédit, une seule fois par livre. */
export const POST = handler(async (_req: Request, ctx: { params: Promise<{ id: string }> }) => {
  const user = await requireParentUnlocked();
  const book = await getOwnedBook(user.id, (await ctx.params).id);
  await tx(async (c) => {
    const { rowCount } = await c.query("SELECT 1 FROM credit_ledger WHERE user_id = $1 AND reason = 'pdf_export' AND ref = $2", [user.id, book.id]);
    if (rowCount) return;
    await spendCredits(c, user.id, PDF_EXPORT_CREDIT_COST, "pdf_export", book.id);
  });
  return ok({ ok: true });
});
