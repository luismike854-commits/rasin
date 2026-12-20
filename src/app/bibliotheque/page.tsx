import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { pageUser } from "@/lib/server/page";
import { listBooks } from "@/lib/server/books";
import { query } from "@/lib/server/db";
import { StoryCover } from "@/components/ui/StoryCover";
import { LOCALE_META } from "@/lib/i18n/locales";
import type { SceneKey } from "@/lib/content/types";
import { ActionButton } from "@/components/ui/ActionButton";
import { DbMissing, databaseConfigured } from "@/components/ui/DbGuard";

export const metadata = { title: "Bibliothèque" };

export default async function LibraryPage({ searchParams }: { searchParams: Promise<{ enfant?: string }> }) {
  const { t } = await getI18n();
  if (!databaseConfigured()) return <DbMissing message={t.errors.dbMissing} />;
  const user = await pageUser("/bibliotheque");
  const { enfant } = await searchParams;
  const [books, children] = await Promise.all([
    listBooks(user.id),
    query<{ id: string; nickname: string }>("SELECT id, nickname FROM child_profiles WHERE user_id = $1 ORDER BY created_at", [user.id]),
  ]);
  const shown = books.filter((b) => b.status !== "hidden" && (!enfant || b.child_id === enfant));
  return (
    <div className="container-r py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="h-display text-4xl">{t.library.title}</h1><p className="mt-2 text-creme/70">{t.library.intro}</p></div>
        <Link href="/creer" className="btn-gold">✦ {t.nav.create}</Link>
      </div>
      {children.length > 1 && (
        <nav className="mt-6 flex flex-wrap gap-2" aria-label={t.library.child}>
          <Link href="/bibliotheque" className={`chip ${!enfant ? "border-or text-or" : "text-creme/70"}`}>{t.library.all}</Link>
          {children.map((c) => <Link key={c.id} href={`/bibliotheque?enfant=${c.id}`} className={`chip ${enfant === c.id ? "border-or text-or" : "text-creme/70"}`}>{c.nickname}</Link>)}
        </nav>
      )}
      {shown.length === 0 ? (
        <div className="card mt-10 p-10 text-center">
          <p className="text-creme/80">{t.library.empty}</p>
          <Link href="/creer" className="btn-gold mt-6">{t.nav.create}</Link>
        </div>
      ) : (
        <ul className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((b) => {
            const finished = Boolean(b.progress?.finished);
            const started = (b.progress?.path?.length ?? 0) > 0;
            return (
              <li key={b.id} className="flex flex-col">
                <Link href={`/lire/${b.id}`} className="block transition hover:-translate-y-1">
                  <StoryCover slug={b.story_slug} title={b.title} scene={b.cover_scene as SceneKey} theme={b.theme} hero={b.hero_snapshot.appearance} companion={b.hero_snapshot.companion} size="sm"
                    badge={finished ? `✓ ${t.library.finished}` : started ? t.library.inProgress : undefined} />
                </Link>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-creme/60">
                  <span className="chip py-0.5">{LOCALE_META[b.locale].short}</span>
                  <span className="chip py-0.5">{b.generation_mode === "ai" ? t.common.aiEngine : t.common.demoBadge}</span>
                  {b.status === "flagged" && <span className="chip border-red-400/50 py-0.5 text-red-200">⚑</span>}
                </div>
                <div className="mt-3 flex gap-2">
                  <Link href={`/lire/${b.id}`} className="btn-violet flex-1 py-2 text-sm">{finished ? t.library.reread : t.library.continue}</Link>
                  <ActionButton url={`/api/books/${b.id}`} method="DELETE" label="🗑" className="btn-ghost px-3 py-2 text-sm" confirm={`${t.common.delete} « ${b.title} » ?`} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
