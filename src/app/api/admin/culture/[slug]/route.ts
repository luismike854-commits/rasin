import { z } from "zod";
import { requireAdmin } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query } from "@/lib/server/db";

export const PATCH = handler(async (req: Request, ctx: { params: Promise<{ slug: string }> }) => {
  const admin = await requireAdmin();
  const { slug } = await ctx.params;
  const { status } = z.object({ status: z.enum(["to_verify", "validated", "rejected"]) }).parse(await req.json());
  await query("UPDATE culture_entries SET review_status = $2, reviewed_by = $3, reviewed_at = now() WHERE slug = $1", [slug, status, admin.id]);
  return ok({ ok: true });
});
