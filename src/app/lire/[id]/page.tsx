import { redirect } from "next/navigation";
import { getI18n } from "@/lib/i18n/server";
import { bookLabels } from "@/lib/i18n";
import { LOCALE_META } from "@/lib/i18n/locales";
import { getCurrentUser } from "@/lib/server/auth";
import { getOwnedBook } from "@/lib/server/books";
import { narrationConfigured } from "@/lib/ai/tts";
import { Reader } from "@/components/reader/Reader";
import { notFound } from "next/navigation";

export const metadata = { title: "Lecture" };

export default async function ReadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/connexion?next=/lire/${id}`);
  const { t } = await getI18n();
  const book = await getOwnedBook(user.id, id).catch(() => null);
  if (!book || book.status === "hidden") notFound();
  return (
    <div className="container-r py-8">
      <Reader
        bookId={book.id} storySlug={book.story_slug} content={book.content} hero={book.hero_snapshot.appearance} companion={book.hero_snapshot.companion} heroName={book.hero_snapshot.name}
        labels={bookLabels(t.reader, book.locale)} speechLang={LOCALE_META[book.locale].speechLang} narration={narrationConfigured()} aiMode={book.generation_mode === "ai"}
        demoLabel={t.common.demoEngine} initialDecisions={book.progress.decisions} initialPageId={book.progress.path?.[book.progress.path.length - 1]}
      />
    </div>
  );
}
