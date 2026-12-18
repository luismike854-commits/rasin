import { z } from "zod";
import { HttpError, requireParentUnlocked } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { one, query } from "@/lib/server/db";
import { createCheckout } from "@/lib/server/stripe";

export const PATCH = handler(async (req: Request, ctx: { params: Promise<{ id: string }> }) => {
  const user = await requireParentUnlocked();
  const { id } = await ctx.params;
  const { decision } = z.object({ decision: z.enum(["approve", "reject"]) }).parse(await req.json());
  const r = await one<{ id: string; kind: "plan" | "credit_pack"; item_code: string; status: string }>(
    "SELECT * FROM purchase_requests WHERE id = $1 AND user_id = $2", [id, user.id]
  );
  if (!r || r.status !== "pending") throw new HttpError(404, "not_found", "Demande introuvable");
  if (decision === "reject") {
    await query("UPDATE purchase_requests SET status = 'rejected', decided_at = now() WHERE id = $1", [id]);
    return ok({ ok: true });
  }
  const url = await createCheckout(user, r.kind, r.item_code);
  await query("UPDATE purchase_requests SET status = 'approved', decided_at = now() WHERE id = $1", [id]);
  return ok({ url });
});
