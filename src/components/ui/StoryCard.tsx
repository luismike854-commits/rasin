import Link from "next/link";
import { tr, type Locale } from "@/lib/i18n/locales";
import type { Collection, StoryDefinition } from "@/lib/content/types";
import { StoryCover } from "./StoryCover";

export function StoryCard({ story, locale, collection, cta }: { story: StoryDefinition; locale: Locale; collection?: Collection; cta: string }) {
  return (
    <article className="group flex flex-col gap-4 animate-fadeup">
      <Link href={`/livres/${story.slug}`} aria-label={tr(story.title, locale)}>
        <StoryCover slug={story.slug} title={tr(story.title, locale)} scene={story.coverScene} theme={story.theme} badge={collection?.name} />
      </Link>
      <div className="px-1">
        <p className="font-display text-sm italic text-or/90">{tr(story.tagline, locale)}</p>
        <p className="mt-2 line-clamp-3 text-sm text-creme/70">{tr(story.synopsis, locale)}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {story.ageBands.map((a) => <span key={a} className="chip text-creme/70">{a}</span>)}
          <Link href={`/livres/${story.slug}`} className="ml-auto text-sm font-bold text-or hover:underline">{cta} →</Link>
        </div>
      </div>
    </article>
  );
}
