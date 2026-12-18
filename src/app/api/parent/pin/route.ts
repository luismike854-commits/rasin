import { z } from "zod";
import bcrypt from "bcryptjs";
import { requireParentUnlocked } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query } from "@/lib/server/db";

export const POST = handler(async (req: Request) => {
  const user = await requireParentUnlocked();
  const { pin } = z.object({ pin: z.string().regex(/^\d{4,6}$/, "4 à 6 chiffres") }).parse(await req.json());
  await query("UPDATE users SET parent_pin_hash = $1 WHERE id = $2", [await bcrypt.hash(pin, 10), user.id]);
  return ok({ ok: true });
});
