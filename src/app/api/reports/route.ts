import { z } from "zod";
import { requireUser } from "@/lib/server/auth";
import { handler, ok, rateLimit } from "@/lib/server/http";
import { query } from "@/lib/server/db";
import { getOwnedBook } from "@/lib/server/books";

export const POST = handler(async (req: Request) => {
  const user = await requireUser();
  rateLimit(`report:${user.id}`, 30, 60 * 60 * 1000);
  const body = z.object({
    bookId: z.string().uuid(), pageId: z.string().max(60).optional(),
    reason: z.enum(["inappropriate", "cultural_error", "scary", "bug", "other"]), details: z.string().max(500).optional(),
  }).parse(await req.json());
  const book = await getOwnedBook(user.id, body.bookId);
  await query("INSERT INTO reports(user_id, book_id, page_id, reason, details) VALUES ($1,$2,$3,$4,$5)", [user.id, book.id, body.pageId ?? null, body.reason, body.details ?? null]);
  if (body.reason === "inappropriate" || body.reason === "scary") await query("UPDATE books SET status = 'flagged' WHERE id = $1", [book.id]);
  return ok({ ok: true });
});
