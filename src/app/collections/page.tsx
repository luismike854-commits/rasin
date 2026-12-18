import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { tr } from "@/lib/i18n/locales";
import { Scene } from "@/components/art/Scene";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { listCollections, listStories } from "@/lib/server/catalog";

export const metadata = { title: "Collections" };

export default async function CollectionsPage() {
  const { t, locale } = await getI18n();
  const [collections, stories] = await Promise.all([listCollections(), listStories()]);
  return (
    <div className="container-r py-14">
      <SectionTitle kicker="Lakay · Lari · Atelye · Tè · Lanmè · Rasin · Lalin · Demen" title={t.collections.title} intro={t.collections.intro} />
      <div className="grid gap-6 md:grid-cols-2">
        {collections.map((c) => {
          const count = stories.filter((s) => s.collection === c.slug).length;
          return (
            <Link key={c.slug} href={`/collections/${c.slug}`} className="card group grid overflow-hidden sm:grid-cols-[1fr_1.2fr]">
              <Scene scene={c.icon} showHero={false} className="h-full min-h-44 w-full transition duration-500 group-hover:scale-105" />
              <div className="p-6">
                <p className="font-display text-3xl font-semibold" style={{ color: c.color }}>{c.name}</p>
                <p className="mt-1 font-semibold text-creme">{tr(c.title, locale)}</p>
                <p className="mt-3 text-sm text-creme/70">{tr(c.description, locale)}</p>
                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-or">
                  {count > 0 ? `${count} ${t.collections.adventures}` : t.common.comingSoon} · {t.collections.explore} →
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
