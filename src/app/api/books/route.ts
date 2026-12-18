import { requireUser } from "@/lib/server/auth";
import { clientIp, handler, ok, rateLimit } from "@/lib/server/http";
import { createBook, createBookSchema } from "@/lib/server/books";

export const POST = handler(async (req: Request) => {
  const user = await requireUser();
  rateLimit(`book:${user.id}:${clientIp(req)}`, 20, 60 * 60 * 1000);
  const input = createBookSchema.parse(await req.json());
  const result = await createBook(user, input);
  return ok(result);
});
