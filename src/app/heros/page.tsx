import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { tr } from "@/lib/i18n/locales";
import { pageUser } from "@/lib/server/page";
import { query } from "@/lib/server/db";
import { HeroAvatar } from "@/components/art/HeroFigure";
import { CompanionAvatar } from "@/components/art/CompanionFigure";
import { PERSONALITIES } from "@/lib/content/options";
import type { HeroAppearance } from "@/lib/content/types";
import { ActionButton } from "@/components/ui/ActionButton";
import { DbMissing, databaseConfigured } from "@/components/ui/DbGuard";

export const metadata = { title: "Héros" };

export default async function HeroesPage() {
  const { t, locale } = await getI18n();
  if (!databaseConfigured()) return <DbMissing message={t.errors.dbMissing} />;
  const user = await pageUser("/heros");
  const heroes = await query<{ id: string; name: string; age: number; appearance: HeroAppearance; personality: string; companion: string; nickname: string | null }>(
    `SELECT h.id, h.name, h.age, h.appearance, h.personality, h.companion, c.nickname
       FROM heroes h LEFT JOIN child_profiles c ON c.id = h.child_id WHERE h.user_id = $1 ORDER BY h.created_at DESC`, [user.id]
  );
  return (
    <div className="container-r py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="h-display text-4xl">{t.hero.myHeroes}</h1><p className="mt-2 text-creme/70">{t.hero.intro}</p></div>
        <Link href="/heros/nouveau" className="btn-gold">✦ {t.hero.newHero}</Link>
      </div>
      {heroes.length === 0 ? (
        <div className="card mt-10 p-10 text-center">
          <p className="text-creme/80">{t.hero.empty}</p>
          <Link href="/heros/nouveau" className="btn-gold mt-6">{t.home.ctaCreate}</Link>
        </div>
      ) : (
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {heroes.map((h) => (
            <li key={h.id} className="card flex flex-col items-center p-6 text-center">
              <div className="flex items-end"><HeroAvatar a={h.appearance} size={150} /><CompanionAvatar id={h.companion} size={52} /></div>
              <h2 className="mt-3 font-display text-2xl text-or">{h.name}</h2>
              <p className="text-sm text-creme/70">{h.age} · {tr(PERSONALITIES.find((p) => p.id === h.personality)?.label ?? { fr: "" }, locale)}{h.nickname ? ` · ${t.library.child} ${h.nickname}` : ""}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <Link href={`/creer?hero=${h.id}`} className="btn-gold text-sm">{t.hero.useHero}</Link>
                <Link href={`/heros/${h.id}`} className="btn-ghost text-sm">{t.hero.edit}</Link>
                <ActionButton url={`/api/heroes/${h.id}`} method="DELETE" label={t.common.delete} className="btn-ghost text-sm" confirm={`${t.common.delete} ${h.name} ?`} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
