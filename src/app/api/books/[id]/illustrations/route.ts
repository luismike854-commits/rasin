import { after } from "next/server";
import { requireParentUnlocked, requireUser } from "@/lib/server/auth";
import { handler, ok, rateLimit } from "@/lib/server/http";
import { illustrationOffer, runIllustrationJob, startIllustrationJob } from "@/lib/server/illustrations";

type Ctx = { params: Promise<{ id: string }> };

/** État : service configuré, formule, pages manquantes, coût, dernière génération (progression). */
export const GET = handler(async (_req: Request, ctx: Ctx) => {
  const user = await requireUser();
  return ok(await illustrationOffer(user, (await ctx.params).id));
});

/**
 * Lance la génération des illustrations manquantes (validation parentale obligatoire).
 * Répond tout de suite ; la génération continue en arrière-plan et sa progression se lit avec GET.
 */
export const POST = handler(async (_req: Request, ctx: Ctx) => {
  const user = await requireParentUnlocked();
  rateLimit(`illus:${user.id}`, 10, 60 * 60 * 1000);
  const job = await startIllustrationJob(user, (await ctx.params).id);
  after(() => runIllustrationJob(job.id).catch((e) => console.error("[illustrations] job", job.id, e)));
  return ok({ job });
});
