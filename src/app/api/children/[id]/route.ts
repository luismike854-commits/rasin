import { requireParentUnlocked } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query } from "@/lib/server/db";

/** Supprime un profil enfant, ses héros et ses livres. */
export const DELETE = handler(async (_req: Request, ctx: { params: Promise<{ id: string }> }) => {
  const { id } = await ctx.params;
  const user = await requireParentUnlocked();
  await query("DELETE FROM books WHERE child_id = $1 AND user_id = $2", [id, user.id]);
  await query("DELETE FROM child_profiles WHERE id = $1 AND user_id = $2", [id, user.id]);
  return ok({ ok: true });
});
