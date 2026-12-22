import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { tr } from "@/lib/i18n/locales";
import { Scene } from "@/components/art/Scene";
import { SAMPLE_BOY } from "@/lib/content/samples";
import { StoryCard } from "@/components/ui/StoryCard";
import { listCollections, listStories } from "@/lib/server/catalog";
import { databaseConfigured } from "@/lib/server/db";
import { COLLECTIONS } from "@/lib/content/collections";
import { SEED_STORIES } from "@/lib/content/stories";
import { CULTURE_ENTRIES } from "@/lib/content/culture";

export default async function HomePage() {
  const { t, locale } = await getI18n();
  const db = databaseConfigured();
  const [stories, collections] = db
    ? await Promise.all([listStories(), listCollections()]).catch(() => [SEED_STORIES, COLLECTIONS] as const)
    : [SEED_STORIES, COLLECTIONS];
  const taptap = CULTURE_ENTRIES.find((c) => c.slug === "taptap")!;

  return (
    <>
      {/* Héros */}
      <section className="relative overflow-hidden">
        <Scene scene="taptap-sky" hero={SAMPLE_BOY.appearance} companion="zanzi" className="absolute inset-0 h-full w-full opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-r from-nuit via-nuit/85 to-nuit/10" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-nuit to-transparent" />
        <div className="container-r relative grid min-h-[78vh] items-center py-20">
          <div className="max-w-2xl animate-fadeup">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-or/40 bg-nuit/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[.25em] text-or">✦ {t.home.kicker}</p>
            <h1 className="h-display text-4xl leading-[1.05] sm:text-6xl">{t.home.title}</h1>
            <p className="mt-4 font-display text-2xl italic text-or">{t.meta.slogan}</p>
            <p className="mt-6 max-w-xl text-lg text-creme/80">{t.home.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/heros/nouveau" className="btn-gold px-7 py-3.5 text-base">{t.home.ctaCreate}</Link>
              <Link href="/catalogue" className="btn-ghost px-7 py-3.5 text-base">{t.home.ctaExplore}</Link>
              <Link href="/livres/le-tap-tap-des-etoiles/extrait" className="btn px-4 py-3.5 text-base text-creme/80 hover:text-or">▶ {t.home.ctaSample}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Étapes */}
      <section className="container-r py-20">
        <h2 className="h-display mb-10 text-center text-3xl sm:text-4xl">{t.home.howTitle}</h2>
        <ol className="grid gap-5 md:grid-cols-4">
          {t.home.steps.map((s, i) => (
            <li key={s.t} className="card relative p-6">
              <span className="font-display text-5xl font-bold text-or/30">{i + 1}</span>
              <h3 className="mt-2 font-display text-xl font-semibold text-creme">{s.t}</h3>
              <p className="mt-2 text-sm text-creme/70">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Catalogue */}
      <section className="container-r py-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="h-display text-3xl sm:text-4xl">{t.home.featuredTitle}</h2>
          <Link href="/catalogue" className="font-bold text-or hover:underline">{t.home.ctaExplore} →</Link>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => <StoryCard key={s.slug} story={s} locale={locale} collection={collections.find((c) => c.slug === s.collection)} cta={t.catalog.details} />)}
        </div>
      </section>

      {/* Derrière la magie */}
      <section className="container-r py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[.3em] text-turquoise-light">✦ {t.home.magicTitle}</p>
            <h2 className="h-display text-3xl sm:text-4xl">{t.home.magicTitle}</h2>
            <p className="mt-4 text-lg text-creme/75">{t.home.magicText}</p>
          </div>
          <div className="card-paper relative overflow-hidden p-7">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-or/30 blur-2xl" />
            <p className="text-xs font-bold uppercase tracking-[.2em] text-violet">{t.reader.behindMagic}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold">{tr(taptap.title, locale)}</h3>
            <p className="mt-3 leading-relaxed text-nuit/80">{tr(taptap.body, locale)}</p>
            <p className="mt-4 text-xs text-nuit/60">{t.reader.sources} : {taptap.sources.map((s) => s.publisher ?? s.label).join(" · ")}</p>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="container-r py-12">
        <h2 className="h-display mb-8 text-3xl sm:text-4xl">{t.home.collectionsTitle}</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {collections.map((c) => (
            <Link key={c.slug} href={`/collections/${c.slug}`} className="group relative overflow-hidden rounded-3xl ring-1 ring-creme/10 transition hover:ring-or/60">
              <Scene scene={c.icon} showHero={false} className="aspect-[4/3] w-full transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-nuit via-nuit/40 to-transparent" />
              <div className="absolute bottom-0 p-4">
                <p className="font-display text-2xl font-semibold" style={{ color: c.color }}>{c.name}</p>
                <p className="text-xs text-creme/80">{tr(c.title, locale)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Sécurité */}
      <section className="container-r py-20">
        <div className="card grid gap-8 p-8 md:grid-cols-[1fr_1.4fr] md:p-12">
          <h2 className="h-display text-3xl">{t.home.safetyTitle}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {t.home.safety.map((s) => (
              <li key={s} className="flex items-start gap-3 rounded-2xl bg-nuit-900/50 p-4 text-sm">
                <span className="mt-0.5 text-turquoise-light">✦</span>{s}
              </li>
            ))}
          </ul>
        </div>
        <blockquote className="mx-auto mt-20 max-w-3xl text-center font-display text-2xl italic leading-snug text-or sm:text-3xl">« {t.home.quote} »</blockquote>
      </section>
    </>
  );
}
