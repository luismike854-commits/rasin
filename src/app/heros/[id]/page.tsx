import { notFound } from "next/navigation";
import { getI18n } from "@/lib/i18n/server";
import { pageUser } from "@/lib/server/page";
import { one, query } from "@/lib/server/db";
import { HeroCreator } from "@/components/forms/HeroCreator";
import type { HeroRow } from "@/lib/server/books";
import { heroToInput } from "@/lib/server/books";

export default async function EditHeroPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { t, locale } = await getI18n();
  const user = await pageUser(`/heros/${id}`);
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const hero = await one<HeroRow & { child_id: string | null }>("SELECT * FROM heroes WHERE id = $1 AND user_id = $2", [id, user.id]);
  if (!hero) notFound();
  const children = await query<{ id: string; nickname: string }>("SELECT id, nickname FROM child_profiles WHERE user_id = $1 ORDER BY created_at", [user.id]);
  return (
    <div className="container-r py-14">
      <h1 className="h-display mb-10 text-4xl">{t.hero.edit} — {hero.name}</h1>
      <HeroCreator t={t} locale={locale} childrenProfiles={children} heroId={hero.id} initial={{ ...heroToInput(hero), childId: hero.child_id }} />
    </div>
  );
}
