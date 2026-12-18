import { getI18n } from "@/lib/i18n/server";
import { tr } from "@/lib/i18n/locales";
import { pageUser } from "@/lib/server/page";
import { one, query } from "@/lib/server/db";
import { listCollections, listStories } from "@/lib/server/catalog";
import { creditBalance } from "@/lib/server/credits";
import { isConfigured } from "@/lib/ai/status";
import { ageBandFor } from "@/lib/content/options";
import type { HeroAppearance } from "@/lib/content/types";
import { CreateWizard } from "@/components/forms/CreateWizard";
import { DbMissing, databaseConfigured } from "@/components/ui/DbGuard";

export const metadata = { title: "Atelier de création" };

export default async function CreatePage({ searchParams }: { searchParams: Promise<{ hero?: string; story?: string }> }) {
  const { t, locale } = await getI18n();
  if (!databaseConfigured()) return <DbMissing message={t.errors.dbMissing} />;
  const sp = await searchParams;
  const user = await pageUser(`/creer${sp.story ? `?story=${encodeURIComponent(sp.story)}` : ""}`);
  const [heroRows, stories, collections, balance, freeUsed] = await Promise.all([
    query<{ id: string; name: string; age: number; appearance: HeroAppearance; companion: string }>(
      "SELECT id, name, age, appearance, companion FROM heroes WHERE user_id = $1 ORDER BY updated_at DESC", [user.id]),
    listStories(), listCollections(), creditBalance(user.id),
    one("SELECT 1 FROM credit_ledger WHERE user_id = $1 AND reason = 'free_first_story'", [user.id]),
  ]);
  return (
    <div className="container-r py-12">
      <h1 className="h-display text-4xl">{t.create.title}</h1>
      <p className="mb-8 mt-2 text-creme/70">{t.create.intro}</p>
      <CreateWizard
        t={t} locale={locale} balance={balance} freeAvailable={!freeUsed} aiAvailable={isConfigured("story")}
        initialHero={sp.hero} initialStory={sp.story}
        heroes={heroRows.map((h) => ({ ...h, ageBand: ageBandFor(h.age) }))}
        collections={collections.map((c) => ({ slug: c.slug, name: c.name, title: tr(c.title, locale), color: c.color }))}
        stories={stories.map((s) => ({
          slug: s.slug, collection: s.collection, title: tr(s.title, locale), tagline: tr(s.tagline, locale), ageBands: s.ageBands,
          theme: s.theme, coverScene: s.coverScene, missions: s.missions.map((m) => ({ id: m.id, label: tr(m.label, locale), goal: tr(m.goal, locale) })),
        }))}
      />
    </div>
  );
}
