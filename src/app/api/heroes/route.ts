import { HttpError, requireUser } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { one } from "@/lib/server/db";
import { buildReferenceSheet } from "@/lib/engine/hero";
import { assertChild, heroBody } from "@/lib/server/heroes";
import { localModeration } from "@/lib/ai/moderation";

export const POST = handler(async (req: Request) => {
  const user = await requireUser();
  const body = heroBody.parse(await req.json());
  if (localModeration(body.name).flagged) throw new HttpError(422, "moderation", "Ce prénom n'est pas accepté.");
  const childId = await assertChild(user.id, body.childId);
  const count = await one<{ n: string }>("SELECT count(*) AS n FROM heroes WHERE user_id = $1", [user.id]);
  if (Number(count?.n) >= 30) throw new HttpError(400, "limit", "Nombre maximal de héros atteint.");
  const sheet = buildReferenceSheet(body);
  const hero = await one<{ id: string }>(
    `INSERT INTO heroes(user_id, child_id, name, age, appearance, personality, talents, companion, reference_sheet)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING id`,
    [user.id, childId, body.name, body.age, JSON.stringify(body.appearance), body.personality, body.talents, body.companion, JSON.stringify(sheet)]
  );
  return ok({ id: hero!.id });
});
