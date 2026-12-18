import { z } from "zod";
import { randomUUID } from "node:crypto";
import { requireAdmin } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { grantCredits } from "@/lib/server/credits";

export const POST = handler(async (req: Request, ctx: { params: Promise<{ id: string }> }) => {
  await requireAdmin();
  const { id } = await ctx.params;
  const { amount } = z.object({ amount: z.number().int().min(-100).max(100).refine((n) => n !== 0) }).parse(await req.json());
  await grantCredits(id, amount, "admin_adjustment", `admin:${randomUUID()}`);
  return ok({ ok: true });
});
