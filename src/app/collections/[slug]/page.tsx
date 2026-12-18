import { notFound } from "next/navigation";
import { getI18n } from "@/lib/i18n/server";
import { tr } from "@/lib/i18n/locales";
import { Scene } from "@/components/art/Scene";
import { StoryCard } from "@/components/ui/StoryCard";
import { listCollections, listStories } from "@/lib/server/catalog";

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { t, locale } = await getI18n();
  const [collections, stories] = await Promise.all([listCollections(), listStories()]);
  const c = collections.find((x) => x.slug === slug);
  if (!c) notFound();
  const list = stories.filter((s) => s.collection === slug);
  return (
    <>
      <section className="relative overflow-hidden">
        <Scene scene={c.icon} showHero={false} className="absolute inset-0 h-full w-full opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-nuit via-nuit/70 to-nuit/30" />
        <div className="container-r relative py-24">
          <p className="font-display text-6xl font-bold" style={{ color: c.color }}>{c.name}</p>
          <h1 className="h-display mt-2 text-3xl">{tr(c.title, locale)}</h1>
          <p className="mt-3 max-w-2xl text-lg text-creme/80">{tr(c.description, locale)}</p>
        </div>
      </section>
      <div className="container-r py-12">
        {list.length ? (
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((s) => <StoryCard key={s.slug} story={s} locale={locale} collection={c} cta={t.catalog.details} />)}
          </div>
        ) : (
          <div className="card p-8 text-creme/70">
            <p>{t.catalog.empty}</p>
            {c.upcoming?.length ? (
              <p className="mt-3"><span className="font-bold text-or">{t.collections.upcoming} :</span> {c.upcoming.map((u) => tr(u, locale)).join(" · ")}</p>
            ) : null}
          </div>
        )}
      </div>
    </>
  );
}
