import { requireParentUnlocked, destroySession, HttpError } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { query } from "@/lib/server/db";
import { deletePrefix } from "@/lib/server/storage";
import { cancelSubscription } from "@/lib/server/stripe";

/** Suppression définitive du compte, des profils, héros, livres et fichiers associés. */
export const POST = handler(async () => {
  const user = await requireParentUnlocked();
  if (user.role === "admin") throw new HttpError(400, "admin", "Un compte administrateur ne peut pas être supprimé ici.");
  await cancelSubscription(user.id).catch(() => {});
  const books = await query<{ id: string }>("SELECT id FROM books WHERE user_id = $1", [user.id]);
  await Promise.all(books.map((b) => deletePrefix(`books/${b.id}/`)));
  await destroySession();
  await query("DELETE FROM users WHERE id = $1", [user.id]);
  return ok({ ok: true });
});
