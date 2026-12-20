import Link from "next/link";
import { notFound } from "next/navigation";
import { getI18n } from "@/lib/i18n/server";
import { tr } from "@/lib/i18n/locales";
import { StoryCover } from "@/components/ui/StoryCover";
import { getStory, listCollections, listCulture } from "@/lib/server/catalog";

export default async function BookDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { t, locale } = await getI18n();
  const story = await getStory(slug);
  if (!story) notFound();
  const [collections, culture] = await Promise.all([listCollections(), listCulture()]);
  const collection = collections.find((c) => c.slug === story.collection);
  const entries = story.culture.map((s) => culture.find((c) => c.slug === s)).filter(Boolean);
  return (
    <div className="container-r py-14">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,420px)_1fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <StoryCover slug={story.slug} title={tr(story.title, locale)} subtitle={tr(story.tagline, locale)} scene={story.coverScene} theme={story.theme} size="lg" />
        </div>
        <div>
          {collection && (
            <Link href={`/collections/${collection.slug}`} className="chip mb-4 border-or/40 text-or">{t.book.collection} {collection.name}</Link>
          )}
          <h1 className="h-display text-4xl sm:text-5xl">{tr(story.title, locale)}</h1>
          <p className="mt-3 font-display text-xl italic text-or">{tr(story.tagline, locale)}</p>
          <div className="mt-4 flex flex-wrap gap-2">{story.ageBands.map((a) => <span key={a} className="chip text-creme/80">{t.common.ages} {a}</span>)}</div>

          <h2 className="mt-10 font-display text-2xl">{t.book.synopsis}</h2>
          <p className="mt-3 text-lg leading-relaxed text-creme/80">{tr(story.synopsis, locale)}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/creer?story=${story.slug}`} className="btn-gold px-6 py-3">{t.catalog.personalize}</Link>
            <Link href={`/livres/${story.slug}/extrait`} className="btn-ghost px-6 py-3">▶ {t.book.sample}</Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="card p-6">
              <h3 className="font-display text-xl">{t.book.customize}</h3>
              <ul className="mt-3 space-y-2 text-sm text-creme/75">{t.book.customizeList.map((x) => <li key={x}>✦ {x}</li>)}</ul>
            </div>
            <div className="card p-6">
              <h3 className="font-display text-xl">{t.book.missions}</h3>
              <ul className="mt-3 space-y-2 text-sm text-creme/75">{story.missions.map((m) => <li key={m.id}>✦ {tr(m.label, locale)}</li>)}</ul>
            </div>
          </div>

          <h2 className="mt-12 font-display text-2xl">{t.book.inside}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {entries.map((e) => (
              <div key={e!.slug} className="rounded-2xl bg-creme p-5 text-nuit">
                <p className="text-[10px] font-bold uppercase tracking-widest text-turquoise-dark">{t.reader.real}</p>
                <p className="mt-1 font-display text-lg font-semibold">{tr(e!.title, locale)}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-violet-light/40 bg-violet/15 p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-violet-light">{t.book.realVsInvented}</p>
            <p className="mt-2 text-creme/85">{tr(story.fictionNote, locale)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
