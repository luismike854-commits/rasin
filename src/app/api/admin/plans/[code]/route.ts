import { z } from "zod";
import { requireAdmin } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query } from "@/lib/server/db";

const schema = z.object({
  priceCents: z.number().int().min(0).max(100000),
  monthlyCredits: z.number().int().min(0).max(1000),
  signupCredits: z.number().int().min(0).max(1000),
  maxChildren: z.number().int().min(1).max(20),
  stripePriceId: z.string().trim().max(100).regex(/^(price_[A-Za-z0-9]+)?$/, "Identifiant price_… attendu").optional(),
  active: z.boolean(),
  pdfExport: z.boolean(),
  aiIllustrations: z.boolean(),
});

export const PUT = handler(async (req: Request, ctx: { params: Promise<{ code: string }> }) => {
  await requireAdmin();
  const { code } = await ctx.params;
  const b = schema.parse(await req.json());
  await query(
    `UPDATE plans SET price_cents=$2, monthly_credits=$3, signup_credits=$4, max_children=$5, stripe_price_id=$6, active=$7,
       data = data || jsonb_build_object('pdfExport', $8::boolean, 'aiIllustrations', $9::boolean) WHERE code=$1`,
    [code, b.priceCents, b.monthlyCredits, b.signupCredits, b.maxChildren, b.stripePriceId || null, b.active, b.pdfExport, b.aiIllustrations]
  );
  return ok({ ok: true });
});
