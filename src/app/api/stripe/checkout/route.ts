import { z } from "zod";
import { requireParentUnlocked } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { createCheckout } from "@/lib/server/stripe";

/** Achat (abonnement ou crédits) : uniquement après validation parentale (PIN ou mot de passe). */
export const POST = handler(async (req: Request) => {
  const user = await requireParentUnlocked();
  const { kind, code } = z.object({ kind: z.enum(["plan", "credit_pack"]), code: z.string().max(40) }).parse(await req.json());
  return ok({ url: await createCheckout(user, kind, code) });
});
