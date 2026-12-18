import { lockParent, requireUser } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";

export const POST = handler(async () => {
  await requireUser();
  await lockParent();
  return ok({ ok: true });
});
