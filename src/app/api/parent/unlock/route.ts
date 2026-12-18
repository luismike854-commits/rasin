import { z } from "zod";
import { HttpError, requireUser, unlockParent } from "@/lib/server/auth";
import { handler, ok, rateLimit } from "@/lib/server/http";

export const POST = handler(async (req: Request) => {
  const user = await requireUser();
  rateLimit(`unlock:${user.id}`, 10, 15 * 60 * 1000);
  const { secret } = z.object({ secret: z.string().min(1).max(200) }).parse(await req.json());
  if (!(await unlockParent(user.id, secret))) throw new HttpError(401, "wrong_secret", "Code ou mot de passe incorrect.");
  return ok({ ok: true });
});
