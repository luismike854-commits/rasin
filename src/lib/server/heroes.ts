import { z } from "zod";
import { HttpError } from "./auth";
import { one } from "./db";
import { heroInputSchema } from "@/lib/engine/hero";

export const heroBody = heroInputSchema.extend({ childId: z.string().uuid().nullable().optional() });

export async function assertChild(userId: string, childId?: string | null): Promise<string | null> {
  if (!childId) return null;
  const c = await one("SELECT 1 FROM child_profiles WHERE id = $1 AND user_id = $2", [childId, userId]);
  if (!c) throw new HttpError(404, "child_not_found", "Profil enfant introuvable");
  return childId;
}
