import { notFound } from "next/navigation";
import { getI18n } from "@/lib/i18n/server";
import { LOCALE_META } from "@/lib/i18n/locales";
import { getStory, listCulture } from "@/lib/server/catalog";
import { assembleBook } from "@/lib/engine/assemble";
import { Reader } from "@/components/reader/Reader";
import { sampleHeroFor } from "@/lib/content/samples";
import { getCurrentUser } from "@/lib/server/auth";

/** Extrait gratuit : livre assemblé à la volée avec un héros exemple, jamais sauvegardé. */
export default async function SamplePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { t, locale } = await getI18n();
  const story = await getStory(slug);
  if (!story) notFound();
  const user = await getCurrentUser();
  const sample = sampleHeroFor(slug);
  const heroName = sample.name;
  const content = assembleBook({
    story, locale, length: "short", culture: await listCulture(),
    hero: { name: heroName, age: 7, appearance: sample.appearance, personality: "curious", talents: ["drawing"], companion: "zanzi" },
    selections: { missionId: story.missions[0].id, powerId: "fly", objectId: "lantern", placeId: "bassin-bleu" },
  });
  return (
    <div className="container-r py-8">
      <Reader
        content={content} storySlug={slug} hero={sample.appearance} companion="zanzi" heroName={heroName} labels={t.reader}
        speechLang={LOCALE_META[locale].speechLang} narration={false} aiMode={false} demoLabel={t.common.demoEngine}
        sample={{ banner: t.reader.sampleBanner, ctaHref: user ? `/creer?story=${slug}` : "/inscription", ctaLabel: user ? t.catalog.personalize : t.nav.signup }}
      />
    </div>
  );
}
