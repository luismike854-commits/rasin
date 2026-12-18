import { z } from "zod";
import { HttpError, requireParentUnlocked } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { one } from "@/lib/server/db";
import { currentPlan } from "@/lib/server/credits";
import { localModeration } from "@/lib/ai/moderation";

const schema = z.object({
  nickname: z.string().trim().min(1).max(24).regex(/^[\p{L}][\p{L}' -]*$/u, "Prénom invalide"),
  ageBand: z.enum(["3-5", "6-8", "9-12"]),
});

export const POST = handler(async (req: Request) => {
  const user = await requireParentUnlocked();
  const body = schema.parse(await req.json());
  if (localModeration(body.nickname).flagged) throw new HttpError(422, "moderation", "Ce prénom n'est pas accepté.");
  const { plan } = await currentPlan(user.id);
  const n = await one<{ n: string }>("SELECT count(*) AS n FROM child_profiles WHERE user_id = $1", [user.id]);
  if (Number(n?.n) >= plan.max_children) throw new HttpError(403, "max_children", `Votre formule permet ${plan.max_children} profil(s).`);
  const row = await one<{ id: string }>("INSERT INTO child_profiles(user_id, nickname, age_band) VALUES ($1,$2,$3) RETURNING id", [user.id, body.nickname, body.ageBand]);
  return ok({ id: row!.id });
});
