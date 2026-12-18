import { z } from "zod";
import { HttpError, requireUser } from "@/lib/server/auth";
import { handler, ok, rateLimit } from "@/lib/server/http";
import { one } from "@/lib/server/db";

/** Demande d'achat émise depuis l'interface enfant : aucun paiement, un parent devra valider. */
export const POST = handler(async (req: Request) => {
  const user = await requireUser();
  rateLimit(`preq:${user.id}`, 10, 60 * 60 * 1000);
  const body = z.object({ kind: z.enum(["credit_pack", "plan"]), itemCode: z.string().max(40), note: z.string().max(200).optional() }).parse(await req.json());
  const exists = body.kind === "plan"
    ? await one("SELECT 1 FROM plans WHERE code = $1 AND active", [body.itemCode])
    : await one("SELECT 1 FROM credit_packs WHERE code = $1 AND active", [body.itemCode]);
  if (!exists) throw new HttpError(404, "not_found", "Article introuvable");
  await one("INSERT INTO purchase_requests(user_id, kind, item_code, note) VALUES ($1,$2,$3,$4) RETURNING id", [user.id, body.kind, body.itemCode, body.note ?? null]);
  return ok({ ok: true });
});
