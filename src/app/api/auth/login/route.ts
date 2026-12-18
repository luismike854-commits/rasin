import { z } from "zod";
import { createSession, HttpError, verifyPassword } from "@/lib/server/auth";
import { clientIp, handler, ok, rateLimit } from "@/lib/server/http";
import { one } from "@/lib/server/db";

const schema = z.object({ email: z.string().trim().toLowerCase().email(), password: z.string().min(1).max(200) });

export const POST = handler(async (req: Request) => {
  rateLimit(`login:${clientIp(req)}`, 20, 15 * 60 * 1000);
  const body = schema.parse(await req.json());
  const user = await one<{ id: string; password_hash: string }>("SELECT id, password_hash FROM users WHERE email = $1", [body.email]);
  if (!user || !(await verifyPassword(body.password, user.password_hash))) throw new HttpError(401, "invalid", "E-mail ou mot de passe incorrect.");
  await createSession(user.id);
  return ok({ ok: true });
});
