import { z } from "zod";
import { requireAdmin } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query } from "@/lib/server/db";

export const PATCH = handler(async (req: Request, ctx: { params: Promise<{ id: string }> }) => {
  await requireAdmin();
  const { id } = await ctx.params;
  const { status } = z.object({ status: z.enum(["resolved", "dismissed"]) }).parse(await req.json());
  await query("UPDATE reports SET status = $2, resolved_at = now() WHERE id = $1", [id, status]);
  return ok({ ok: true });
});
