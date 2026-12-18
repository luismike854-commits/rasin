import { requireParentUnlocked } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query } from "@/lib/server/db";
import { deletePrefix } from "@/lib/server/storage";

export const POST = handler(async () => {
  const user = await requireParentUnlocked();
  const books = await query<{ id: string }>("DELETE FROM books WHERE user_id = $1 RETURNING id", [user.id]);
  await Promise.all(books.map((b) => deletePrefix(`books/${b.id}/`)));
  return ok({ ok: true, deleted: books.length });
});
