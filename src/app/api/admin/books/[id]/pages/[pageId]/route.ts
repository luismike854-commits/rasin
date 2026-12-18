import { z } from "zod";
import { HttpError, requireAdmin } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { restorePageImage } from "@/lib/server/illustrations";

/** Rétablit une illustration masquée après un signalement, une fois la revue faite. */
export const PATCH = handler(async (req: Request, ctx: { params: Promise<{ id: string; pageId: string }> }) => {
  await requireAdmin();
  const { id, pageId } = await ctx.params;
  z.object({ action: z.literal("restore_image") }).parse(await req.json());
  if (!(await restorePageImage(id, pageId))) throw new HttpError(404, "not_found", "Aucune illustration masquée sur cette page.");
  return ok({ ok: true });
});
