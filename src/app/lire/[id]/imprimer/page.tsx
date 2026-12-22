import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { bookLabels } from "@/lib/i18n";
import { getCurrentUser } from "@/lib/server/auth";
import { getOwnedBook } from "@/lib/server/books";
import { currentPlan, creditBalance } from "@/lib/server/credits";
import { one } from "@/lib/server/db";
import { computePath, pageText, type Decisions } from "@/lib/engine/assemble";
import { Scene } from "@/components/art/Scene";
import { StoryCover } from "@/components/ui/StoryCover";
import { PrintTrigger } from "@/components/ui/PrintTrigger";
import { ActionButton } from "@/components/ui/ActionButton";
import { PDF_EXPORT_CREDIT_COST } from "@/lib/content/plans";

export const metadata = { title: "Export PDF" };

/** Complète les décisions manquantes (premier choix) pour produire un livre imprimable entier. */
function completeDecisions(content: Parameters<typeof computePath>[0], d: Decisions): Decisions {
  const out = { ...d };
  for (let i = 0; i < 10; i++) {
    const path = computePath(content, out);
    const last = content.pages.find((p) => p.id === path[path.length - 1]);
    if (!last?.choice || out[last.choice.key]) break;
    out[last.choice.key] = last.choice.options[0].id;
  }
  return out;
}

export default async function PrintPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/connexion?next=/lire/${id}/imprimer`);
  const { t } = await getI18n();
  const book = await getOwnedBook(user.id, id).catch(() => null);
  if (!book) notFound();

  const bl = bookLabels(t.reader, book.locale);
  const { plan } = await currentPlan(user.id);
  const paid = await one("SELECT 1 FROM credit_ledger WHERE user_id = $1 AND reason = 'pdf_export' AND ref = $2", [user.id, book.id]);
  if (!plan.data.pdfExport && !paid) {
    const balance = await creditBalance(user.id);
    return (
      <div className="container-r py-20">
        <div className="card mx-auto max-w-lg p-8 text-center">
          <h1 className="font-display text-3xl">{t.reader.exportPdf}</h1>
          <p className="mt-4 text-creme/75">{t.reader.exportCost}</p>
          <p className="mt-2 text-sm text-creme/60">{t.create.balance} : {balance} {t.nav.credits}</p>
          <p className="mt-2 text-sm text-creme/60">{t.plans.parentRequired}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {user.parent_unlocked ? (
              <ActionButton url={`/api/books/${book.id}/export`} label={`${t.common.confirm} (−${PDF_EXPORT_CREDIT_COST})`} />
            ) : (
              <Link href={`/parents?next=/lire/${book.id}/imprimer`} className="btn-gold">{t.parents.unlock}</Link>
            )}
            <Link href="/abonnements" className="btn-ghost">{t.nav.plans}</Link>
          </div>
        </div>
      </div>
    );
  }

  const decisions = completeDecisions(book.content, book.progress.decisions ?? {});
  const path = computePath(book.content, decisions);
  const hero = book.hero_snapshot;
  return (
    <div className="bg-white text-nuit">
      <PrintTrigger label={t.reader.exportPdf} hint={t.reader.printHint} />
      <section className="print-page mx-auto grid max-w-5xl place-items-center p-8">
        <div className="w-[420px]"><StoryCover slug={book.story_slug} title={book.content.title} subtitle={book.content.subtitle} scene={book.content.coverScene} theme={book.content.theme} hero={hero.appearance} companion={hero.companion} size="lg" /></div>
      </section>
      {path.map((pid, i) => {
        const p = book.content.pages.find((x) => x.id === pid)!;
        const chosen = p.choice ? p.choice.options.find((o) => o.id === decisions[p.choice!.key]) : undefined;
        return (
          <section key={pid} className="print-page mx-auto grid max-w-5xl grid-cols-2 items-center gap-8 p-8">
            {p.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.imageUrl} alt="" className="w-full rounded-2xl" />
            ) : (
              <Scene scene={p.scene} pose={p.pose} story={book.story_slug} hero={hero.appearance} companion={hero.companion} className="w-full rounded-2xl" />
            )}
            <div>
              <p className="book-text text-xl leading-relaxed">{pageText(p, decisions)}</p>
              {p.choice && chosen && <p className="mt-4 rounded-xl bg-creme p-3 text-sm"><b>{p.choice.prompt}</b> → {chosen.label}</p>}
              {p.ending && <p className="mt-6 font-display text-2xl italic text-violet">— {bl.theEnd} —</p>}
              <p className="mt-6 text-xs text-nuit/40">{i + 1}</p>
            </div>
          </section>
        );
      })}
      <section className="print-page mx-auto max-w-5xl p-8">
        <h2 className="font-display text-3xl">{bl.behindMagic}</h2>
        <p className="mt-3 rounded-xl bg-violet/10 p-3 text-sm"><b>{bl.invented} · </b>{book.content.fictionNote}</p>
        <div className="mt-4 grid grid-cols-2 gap-4">
          {book.content.behindMagic.map((b) => (
            <article key={b.slug} className="rounded-xl border p-4">
              <h3 className="font-display text-lg font-semibold">{b.title}</h3>
              <p className="mt-1 text-sm">{b.body}</p>
              <p className="mt-2 text-[11px] text-nuit/60">{bl.sources} : {b.sources.map((s) => `${s.label}${s.url ? ` (${s.url})` : ""}`).join(" ; ")}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
