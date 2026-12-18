import { z } from "zod";
import { HttpError, requireUser } from "@/lib/server/auth";
import { handler, rateLimit } from "@/lib/server/http";
import { getOwnedBook } from "@/lib/server/books";
import { synthesize, narrationConfigured } from "@/lib/ai/tts";

export const POST = handler(async (req: Request) => {
  if (!narrationConfigured()) throw new HttpError(503, "not_configured", "Narration non configurée");
  const user = await requireUser();
  rateLimit(`tts:${user.id}`, 120, 60 * 60 * 1000);
  const { bookId, text } = z.object({ bookId: z.string().uuid(), text: z.string().min(1).max(4000) }).parse(await req.json());
  const book = await getOwnedBook(user.id, bookId);
  // Le texte doit provenir du livre (empêche l'usage du service pour d'autres textes).
  const haystack = JSON.stringify(book.content);
  if (!haystack.includes(JSON.stringify(text.slice(0, 40)).slice(1, -1))) throw new HttpError(400, "invalid_text", "Texte inconnu");
  const audio = await synthesize(text, book.locale);
  return new Response(new Uint8Array(audio), { headers: { "content-type": "audio/mpeg", "cache-control": "private, max-age=3600" } });
});
