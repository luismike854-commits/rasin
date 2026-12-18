import { getI18n } from "@/lib/i18n/server";
import { pageUser } from "@/lib/server/page";
import { query } from "@/lib/server/db";
import { HeroCreator } from "@/components/forms/HeroCreator";
import { DbMissing, databaseConfigured } from "@/components/ui/DbGuard";

export const metadata = { title: "Créateur de héros" };

export default async function NewHeroPage() {
  const { t, locale } = await getI18n();
  if (!databaseConfigured()) return <DbMissing message={t.errors.dbMissing} />;
  const user = await pageUser("/heros/nouveau");
  const children = await query<{ id: string; nickname: string }>("SELECT id, nickname FROM child_profiles WHERE user_id = $1 ORDER BY created_at", [user.id]);
  return (
    <div className="container-r py-14">
      <h1 className="h-display text-4xl">{t.hero.title}</h1>
      <p className="mb-10 mt-2 max-w-2xl text-creme/70">{t.hero.intro}</p>
      <HeroCreator t={t} locale={locale} childrenProfiles={children} />
    </div>
  );
}
