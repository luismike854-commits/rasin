import { requireParentUnlocked } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { createPortal } from "@/lib/server/stripe";

export const POST = handler(async () => {
  const user = await requireParentUnlocked();
  return ok({ url: await createPortal(user) });
});
