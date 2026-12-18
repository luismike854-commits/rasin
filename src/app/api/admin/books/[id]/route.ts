import { z } from "zod";
import { requireAdmin } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query } from "@/lib/server/db";

export const PATCH = handler(async (req: Request, ctx: { params: Promise<{ id: string }> }) => {
  await requireAdmin();
  const { id } = await ctx.params;
  const { status } = z.object({ status: z.enum(["ready", "hidden", "flagged"]) }).parse(await req.json());
  await query("UPDATE books SET status = $2 WHERE id = $1", [id, status]);
  return ok({ ok: true });
});
