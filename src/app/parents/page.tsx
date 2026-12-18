import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { tr } from "@/lib/i18n/locales";
import { pageUser } from "@/lib/server/page";
import { query } from "@/lib/server/db";
import { creditBalance, currentPlan } from "@/lib/server/credits";
import { AGE_BANDS } from "@/lib/content/options";
import { ActionButton } from "@/components/ui/ActionButton";
import { AddChildForm, PinForm, UnlockForm } from "@/components/forms/ParentForms";
import { DbMissing, databaseConfigured } from "@/components/ui/DbGuard";

export const metadata = { title: "Espace parental" };

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="card p-6"><h2 className="font-display text-2xl text-or">{title}</h2><div className="mt-4">{children}</div></section>;
}

export default async function ParentsPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { t, locale } = await getI18n();
  if (!databaseConfigured()) return <DbMissing message={t.errors.dbMissing} />;
  const user = await pageUser("/parents");
  const { next } = await searchParams;
  const p = t.parents;

  if (!user.parent_unlocked) {
    return (
      <div className="container-r py-20">
        <div className="mb-8 text-center"><p className="text-5xl" aria-hidden="true">🔒</p><h1 className="h-display mt-4 text-4xl">{p.title}</h1><p className="mt-2 text-creme/70">{p.locked}</p></div>
        <UnlockForm labels={{ prompt: p.unlockPrompt, unlock: p.unlock, wrong: p.wrongSecret }} next={next} />
      </div>
    );
  }

  const [children, requests, books, reports, balance, { plan, status, periodEnd }] = await Promise.all([
    query<{ id: string; nickname: string; age_band: string; heroes: string; books: string }>(
      `SELECT c.id, c.nickname, c.age_band,
         (SELECT count(*) FROM heroes h WHERE h.child_id = c.id) AS heroes, (SELECT count(*) FROM books b WHERE b.child_id = c.id) AS books
         FROM child_profiles c WHERE c.user_id = $1 ORDER BY c.created_at`, [user.id]),
    query<{ id: string; kind: string; item_code: string; created_at: string }>("SELECT id, kind, item_code, created_at FROM purchase_requests WHERE user_id = $1 AND status = 'pending' ORDER BY created_at DESC", [user.id]),
    query<{ id: string; title: string; created_at: string; generation_mode: string; status: string }>("SELECT id, title, created_at, generation_mode, status FROM books WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50", [user.id]),
    query<{ id: string; reason: string; status: string; created_at: string; title: string | null }>(
      "SELECT r.id, r.reason, r.status, r.created_at, b.title FROM reports r LEFT JOIN books b ON b.id = r.book_id WHERE r.user_id = $1 ORDER BY r.created_at DESC LIMIT 20", [user.id]),
    creditBalance(user.id), currentPlan(user.id),
  ]);
  const fmt = new Intl.DateTimeFormat(locale === "ht" ? "fr" : locale, { dateStyle: "medium" });

  return (
    <div className="container-r py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="h-display text-4xl">{p.title}</h1><p className="mt-2 text-creme/70">{p.intro}</p></div>
        <div className="flex items-center gap-3"><span className="text-sm text-turquoise">🔓 {p.unlockedFor}</span><ActionButton url="/api/parent/lock" label={`🔒 ${p.lock}`} className="btn-ghost" /></div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Section title={p.requests}>
          {requests.length === 0 ? <p className="text-creme/60">{p.noRequests}</p> : (
            <ul className="space-y-3">
              {requests.map((r) => (
                <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-black/20 p-3">
                  <span>{r.kind === "plan" ? t.nav.plans : t.plans.packs} · <strong>{r.item_code}</strong> <span className="text-xs text-creme/50">{fmt.format(new Date(r.created_at))}</span></span>
                  <span className="flex gap-2">
                    <ActionButton url={`/api/parent/requests/${r.id}`} method="PATCH" body={{ decision: "approve" }} label={p.approve} className="btn-gold text-sm" />
                    <ActionButton url={`/api/parent/requests/${r.id}`} method="PATCH" body={{ decision: "reject" }} label={p.reject} className="btn-ghost text-sm" />
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Section>

        <Section title={p.plan}>
          <p className="text-lg">{t.plans.current} : <strong className="text-or">{tr(plan.data.name, locale)}</strong>{status && <span className="ml-2 chip py-0.5 text-xs">{status}</span>}</p>
          {periodEnd && <p className="text-sm text-creme/60">→ {fmt.format(new Date(periodEnd))}</p>}
          <p className="mt-2">{p.balance} : <strong>{balance}</strong> {t.nav.credits}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/abonnements" className="btn-gold">{t.nav.plans}</Link>
            {status && <ActionButton url="/api/stripe/portal" label={t.plans.manage} className="btn-ghost" />}
          </div>
        </Section>

        <Section title={p.children}>
          <p className="text-sm text-creme/60">{p.maxChildren.replace("{n}", String(plan.max_children))}</p>
          <ul className="mt-3 space-y-2">
            {children.map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-3 rounded-xl bg-black/20 p-3">
                <span><strong>{c.nickname}</strong> · {c.age_band} · {c.heroes} {t.nav.heroes.toLowerCase()} · {c.books} 📖</span>
                <ActionButton url={`/api/children/${c.id}`} method="DELETE" label={t.common.delete} className="btn-ghost text-xs" typedConfirm="SUPPRIMER" confirm={p.deleteConfirm} />
              </li>
            ))}
          </ul>
          {children.length < plan.max_children && (
            <AddChildForm labels={{ nickname: p.nickname, ageBand: p.ageBand, add: p.addChild }} bands={AGE_BANDS.map((b) => ({ id: b.id, label: tr(b.label, locale) }))} />
          )}
        </Section>

        <Section title={p.pin}>
          <p className="text-sm text-creme/70">{p.unlockPrompt}</p>
          <PinForm labels={{ set: p.pinSet, saved: p.pinSaved }} />
          <h3 className="mt-6 font-semibold">{p.controls}</h3>
          <ul className="mt-2 space-y-1 text-sm text-creme/80">{p.controlsList.map((c) => <li key={c}>✓ {c}</li>)}</ul>
        </Section>

        <Section title={p.books}>
          {books.length === 0 ? <p className="text-creme/60">{t.library.empty}</p> : (
            <ul className="max-h-80 space-y-2 overflow-auto pr-2">
              {books.map((b) => (
                <li key={b.id} className="flex items-center justify-between gap-3 rounded-xl bg-black/20 p-3 text-sm">
                  <Link href={`/lire/${b.id}`} className="hover:text-or">{b.title}{b.status === "flagged" && " ⚑"}</Link>
                  <ActionButton url={`/api/books/${b.id}`} method="DELETE" label={t.common.delete} className="btn-ghost text-xs" confirm={`${t.common.delete} ?`} />
                </li>
              ))}
            </ul>
          )}
        </Section>

        <Section title={p.reports}>
          {reports.length === 0 ? <p className="text-creme/60">—</p> : (
            <ul className="space-y-2 text-sm">
              {reports.map((r) => (
                <li key={r.id} className="rounded-xl bg-black/20 p-3">{t.reader.reportReasons[r.reason as keyof typeof t.reader.reportReasons]} · {r.title ?? "—"} · <span className="text-or">{r.status}</span></li>
              ))}
            </ul>
          )}
        </Section>

        <section className="card border-red-400/20 p-6 lg:col-span-2">
          <h2 className="font-display text-2xl text-or">{p.data}</h2>
          <p className="mt-3 max-w-3xl text-sm text-creme/70">{p.dataText}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/api/parent/export" className="btn-ghost">⬇ {p.exportData}</a>
            <ActionButton url="/api/parent/delete-books" label={p.deleteBooks} className="btn-danger" typedConfirm="SUPPRIMER" confirm={p.deleteConfirm} successLabel={p.deleted} />
            {user.role !== "admin" && <ActionButton url="/api/parent/delete-account" label={p.deleteAccount} className="btn-danger" typedConfirm="SUPPRIMER" confirm={p.deleteConfirm} redirectTo="/" />}
          </div>
        </section>
      </div>
    </div>
  );
}
