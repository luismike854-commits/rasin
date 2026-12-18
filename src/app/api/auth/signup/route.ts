import { z } from "zod";
import { createSession, hashPassword, HttpError } from "@/lib/server/auth";
import { clientIp, handler, ok, rateLimit } from "@/lib/server/http";
import { one } from "@/lib/server/db";
import { isLocale } from "@/lib/i18n/locales";

const schema = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  password: z.string().min(8).max(200),
  displayName: z.string().trim().min(1).max(60),
  guardian: z.literal(true),
  terms: z.literal(true),
  locale: z.string().optional(),
});

export const POST = handler(async (req: Request) => {
  rateLimit(`signup:${clientIp(req)}`, 10, 60 * 60 * 1000);
  const body = schema.parse(await req.json());
  const exists = await one("SELECT 1 FROM users WHERE email = $1", [body.email]);
  if (exists) throw new HttpError(409, "exists", "Un compte existe déjà avec cet e-mail.");
  const user = await one<{ id: string }>(
    "INSERT INTO users(email, password_hash, display_name, locale, guardian_confirmed_at) VALUES ($1,$2,$3,$4, now()) RETURNING id",
    [body.email, await hashPassword(body.password), body.displayName, isLocale(body.locale) ? body.locale : "fr"]
  );
  await createSession(user!.id);
  return ok({ ok: true });
});
