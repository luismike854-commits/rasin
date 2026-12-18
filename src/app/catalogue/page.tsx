import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { StoryCard } from "@/components/ui/StoryCard";
import { listCollections, listStories } from "@/lib/server/catalog";

export const metadata = { title: "Catalogue" };

export default async function CataloguePage({ searchParams }: { searchParams: Promise<{ c?: string; age?: string }> }) {
  const { c, age } = await searchParams;
  const { t, locale } = await getI18n();
  const [collections, stories] = await Promise.all([listCollections(), listStories()]);
  const list = stories.filter((s) => (!c || s.collection === c) && (!age || s.ageBands.includes(age as never)));
  const link = (params: Record<string, string | undefined>) => {
    const q = new URLSearchParams(Object.entries({ c, age, ...params }).filter(([, v]) => v) as [string, string][]).toString();
    return `/catalogue${q ? `?${q}` : ""}`;
  };
  return (
    <div className="container-r py-14">
      <SectionTitle title={t.catalog.title} intro={t.catalog.intro} />
      <div className="mb-10 flex flex-wrap gap-2">
        <Link href={link({ c: undefined })} className={`chip ${!c ? "border-or bg-or text-nuit" : "text-creme/80"}`}>{t.catalog.filterAll}</Link>
        {collections.map((col) => (
          <Link key={col.slug} href={link({ c: col.slug })} className={`chip ${c === col.slug ? "border-or bg-or text-nuit" : "text-creme/80"}`}>{col.name}</Link>
        ))}
        <span className="mx-2 hidden w-px bg-creme/20 sm:block" />
        {["3-5", "6-8", "9-12"].map((a) => (
          <Link key={a} href={link({ age: age === a ? undefined : a })} className={`chip ${age === a ? "border-turquoise bg-turquoise text-nuit" : "text-creme/80"}`}>{a}</Link>
        ))}
      </div>
      {list.length ? (
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => <StoryCard key={s.slug} story={s} locale={locale} collection={collections.find((x) => x.slug === s.collection)} cta={t.catalog.details} />)}
        </div>
      ) : <p className="card p-8 text-creme/70">{t.catalog.empty}</p>}
    </div>
  );
}
