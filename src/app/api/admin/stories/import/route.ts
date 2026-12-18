import { requireAdmin, HttpError } from "@/lib/server/auth";
import { handler, ok } from "@/lib/server/http";
import { upsertStory } from "@/lib/server/catalog";
import { storySchema } from "@/lib/content/schema";
import { cultureBySlug } from "@/lib/content/culture";

/** Import d'une aventure au format JSON (structure validée). Importée non publiée pour relecture. */
export const POST = handler(async (req: Request) => {
  await requireAdmin();
  const story = storySchema.parse(await req.json());
  const missing = story.culture.filter((s) => !cultureBySlug(s));
  if (missing.length) throw new HttpError(422, "culture", `Fiches culturelles inconnues : ${missing.join(", ")}`);
  await upsertStory(story as never, false);
  return ok({ slug: story.slug });
});
