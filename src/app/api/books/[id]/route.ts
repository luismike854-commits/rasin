import { requireUser } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query } from "@/lib/server/db";
import { getOwnedBook } from "@/lib/server/books";

type Ctx = { params: Promise<{ id: string }> };

export const GET = handler(async (_req: Request, ctx: Ctx) => {
  const user = await requireUser();
  const book = await getOwnedBook(user.id, (await ctx.params).id);
  return ok(book);
});

export const DELETE = handler(async (_req: Request, ctx: Ctx) => {
  const user = await requireUser();
  const book = await getOwnedBook(user.id, (await ctx.params).id);
  await query("DELETE FROM books WHERE id = $1 AND user_id = $2", [book.id, user.id]);
  return ok({ ok: true });
});
