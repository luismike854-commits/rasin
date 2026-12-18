import { z } from "zod";
import { requireAdmin } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query } from "@/lib/server/db";

const schema = z.object({
  credits: z.number().int().min(1).max(1000),
  priceCents: z.number().int().min(50).max(100000),
  stripePriceId: z.string().trim().max(100).regex(/^(price_[A-Za-z0-9]+)?$/).optional(),
  active: z.boolean(),
});

export const PUT = handler(async (req: Request, ctx: { params: Promise<{ code: string }> }) => {
  await requireAdmin();
  const { code } = await ctx.params;
  const b = schema.parse(await req.json());
  await query("UPDATE credit_packs SET credits=$2, price_cents=$3, stripe_price_id=$4, active=$5 WHERE code=$1", [code, b.credits, b.priceCents, b.stripePriceId || null, b.active]);
  return ok({ ok: true });
});
