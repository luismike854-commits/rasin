import { getObject } from "@/lib/server/storage";
import { requireUser } from "@/lib/server/auth";
import { getOwnedBook } from "@/lib/server/books";
import { handler } from "@/lib/server/http";

/** Sert les fichiers générés (illustrations IA) uniquement au propriétaire du livre. */
export const GET = handler(async (_req: Request, ctx: { params: Promise<{ key: string[] }> }) => {
  const { key } = await ctx.params;
  const user = await requireUser();
  if (key[0] !== "books" || !key[1]) return new Response("Not found", { status: 404 });
  await getOwnedBook(user.id, key[1]);
  const body = await getObject(key.join("/"));
  if (!body) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(body), { headers: { "content-type": key.at(-1)!.endsWith(".png") ? "image/png" : "application/octet-stream", "cache-control": "private, max-age=86400" } });
});
