import { z } from "zod";
import { requireAdmin } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query } from "@/lib/server/db";

export const PATCH = handler(async (req: Request, ctx: { params: Promise<{ slug: string }> }) => {
  await requireAdmin();
  const { slug } = await ctx.params;
  const { published } = z.object({ published: z.boolean() }).parse(await req.json());
  await query("UPDATE stories SET published = $2, updated_at = now() WHERE slug = $1", [slug, published]);
  return ok({ ok: true });
});
