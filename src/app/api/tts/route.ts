import { z } from "zod";
import { HttpError, requireUser } from "@/lib/server/auth";
import { handler, rateLimit } from "@/lib/server/http";
import { getOwnedBook } from "@/lib/server/books";
import { narrate, narrationConfigured, NarrationUnavailable } from "@/lib/ai/tts";
import { narrationText } from "@/lib/engine/narration";
import { getDict } from "@/lib/i18n";

const schema = z.object({
  bookId: z.string().uuid(),
  part: z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("cover") }),
    z.object({ kind: z.literal("page"), id: z.string().max(60) }),
    z.object({ kind: z.literal("magic") }),
    z.object({ kind: z.literal("end") }),
  ]),
  decisions: z.record(z.string().max(40), z.string().max(40)).default({}),
});

/**
 * Narration d'une partie d'un livre. Le texte est reconstruit côté serveur à partir du livre
 * de la famille connectée : le service ne peut pas servir à lire d'autres textes.
 */
export const POST = handler(async (req: Request) => {
  if (!narrationConfigured()) throw new HttpError(503, "not_configured", "Narration non configurée");
  const user = await requireUser();
  rateLimit(`tts:${user.id}`, 120, 60 * 60 * 1000);
  const body = schema.parse(await req.json());
  const book = await getOwnedBook(user.id, body.bookId);
  const text = narrationText(book.content, body.part, body.decisions, getDict(book.locale).reader.theEnd);
  if (!text) throw new HttpError(404, "not_found", "Page introuvable");
  if (text.length > 5000) throw new HttpError(400, "too_long", "Passage trop long");
  try {
    const { audio, cached } = await narrate(book.id, text, book.locale);
    return new Response(new Uint8Array(audio), {
      headers: { "content-type": "audio/mpeg", "cache-control": "private, max-age=86400", "x-revora-cache": cached ? "hit" : "miss" },
    });
  } catch (e) {
    if (e instanceof NarrationUnavailable) throw new HttpError(503, "narration_unavailable", e.message);
    throw e;
  }
});
