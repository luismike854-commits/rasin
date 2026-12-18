import { z } from "zod";
import { getCurrentUser } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query } from "@/lib/server/db";
import { LOCALES } from "@/lib/i18n/locales";

export const POST = handler(async (req: Request) => {
  const { locale } = z.object({ locale: z.enum(LOCALES) }).parse(await req.json());
  const user = await getCurrentUser();
  if (user) await query("UPDATE users SET locale = $1 WHERE id = $2", [locale, user.id]);
  return ok({ ok: true });
});
