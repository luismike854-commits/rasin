import { z } from "zod";
import { requireUser } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query } from "@/lib/server/db";
import { getOwnedBook } from "@/lib/server/books";
import { computePath } from "@/lib/engine/assemble";

const schema = z.object({
  decisions: z.record(z.string().max(40), z.string().max(40)),
  pageId: z.string().max(60).optional(),
  finished: z.boolean().optional(),
});

export const PATCH = handler(async (req: Request, ctx: { params: Promise<{ id: string }> }) => {
  const user = await requireUser();
  const book = await getOwnedBook(user.id, (await ctx.params).id);
  const body = schema.parse(await req.json());
  // On ne conserve que des décisions valides pour ce livre.
  const valid: Record<string, string> = {};
  for (const p of book.content.pages) {
    if (p.choice && body.decisions[p.choice.key] && p.choice.options.some((o) => o.id === body.decisions[p.choice!.key])) {
      valid[p.choice.key] = body.decisions[p.choice.key];
    }
  }
  const full = computePath(book.content, valid);
  const cut = body.pageId ? full.indexOf(body.pageId) : -1;
  const path = cut >= 0 ? full.slice(0, cut + 1) : full.slice(0, 1);
  const finished = Boolean(body.finished) || Boolean(book.progress.finished);
  await query("UPDATE books SET progress = $1, updated_at = now() WHERE id = $2", [JSON.stringify({ path, decisions: valid, finished }), book.id]);
  return ok({ ok: true });
});
