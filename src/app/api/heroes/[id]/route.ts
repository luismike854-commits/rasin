import { HttpError, requireUser } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query } from "@/lib/server/db";
import { buildReferenceSheet } from "@/lib/engine/hero";
import { localModeration } from "@/lib/ai/moderation";
import { assertChild, heroBody } from "@/lib/server/heroes";

type Ctx = { params: Promise<{ id: string }> };

export const PUT = handler(async (req: Request, ctx: Ctx) => {
  const { id } = await ctx.params;
  const user = await requireUser();
  const body = heroBody.parse(await req.json());
  if (localModeration(body.name).flagged) throw new HttpError(422, "moderation", "Ce prénom n'est pas accepté.");
  const childId = await assertChild(user.id, body.childId);
  const rows = await query(
    `UPDATE heroes SET child_id=$3, name=$4, age=$5, appearance=$6, personality=$7, talents=$8, companion=$9, reference_sheet=$10, updated_at=now()
     WHERE id=$1 AND user_id=$2 RETURNING id`,
    [id, user.id, childId, body.name, body.age, JSON.stringify(body.appearance), body.personality, body.talents, body.companion, JSON.stringify(buildReferenceSheet(body))]
  );
  if (!rows.length) throw new HttpError(404, "not_found", "Héros introuvable");
  return ok({ id });
});

export const DELETE = handler(async (_req: Request, ctx: Ctx) => {
  const { id } = await ctx.params;
  const user = await requireUser();
  await query("DELETE FROM heroes WHERE id = $1 AND user_id = $2", [id, user.id]);
  return ok({ ok: true });
});
