import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { tr } from "@/lib/i18n/locales";
import { pageAdmin } from "@/lib/server/page";
import { one, query } from "@/lib/server/db";
import { listCulture, listStories } from "@/lib/server/catalog";
import { integrationStatus } from "@/lib/ai/status";
import type { PlanRow } from "@/lib/server/credits";
import { ActionButton } from "@/components/ui/ActionButton";
import { GrantCredits, PackEditor, PlanEditor, StoryImport } from "@/components/forms/AdminForms";

export const metadata = { title: "Administration" };

function Card({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return <section id={id} className="card scroll-mt-24 p-6"><h2 className="font-display text-2xl text-or">{title}</h2><div className="mt-4">{children}</div></section>;
}

export default async function AdminPage() {
  await pageAdmin();
  const { t, locale } = await getI18n();
  const a = t.admin;
  const [counts, integrations, plans, packs, stories, culture, reports, users] = await Promise.all([
    one<{ users: string; books: string; heroes: string; reports: string; subs: string }>(`SELECT
      (SELECT count(*) FROM users WHERE role = 'parent') AS users, (SELECT count(*) FROM books) AS books, (SELECT count(*) FROM heroes) AS heroes,
      (SELECT count(*) FROM reports WHERE status = 'open') AS reports, (SELECT count(*) FROM subscriptions WHERE status IN ('active','trialing')) AS subs`),
    Promise.resolve(integrationStatus()),
    query<PlanRow>("SELECT * FROM plans ORDER BY sort_order"),
    query<{ code: string; credits: number; price_cents: number; stripe_price_id: string | null; active: boolean }>("SELECT * FROM credit_packs ORDER BY price_cents"),
    listStories({ includeUnpublished: true }),
    listCulture(),
    query<{ id: string; reason: string; details: string | null; page_id: string | null; created_at: string; book_id: string | null; title: string | null; book_status: string | null; hidden_image: string | null }>(
      `SELECT r.id, r.reason, r.details, r.page_id, r.created_at, r.book_id, b.title, b.status AS book_status,
         (SELECT p->>'hiddenImageUrl' FROM jsonb_array_elements(b.content->'pages') AS e(p) WHERE p->>'id' = r.page_id) AS hidden_image
         FROM reports r LEFT JOIN books b ON b.id = r.book_id WHERE r.status = 'open' ORDER BY r.created_at DESC LIMIT 50`),
    query<{ id: string; email: string; display_name: string; created_at: string; books: string; balance: string; plan: string | null }>(
      `SELECT u.id, u.email, u.display_name, u.created_at, (SELECT count(*) FROM books b WHERE b.user_id = u.id) AS books,
         (SELECT COALESCE(SUM(delta),0) FROM credit_ledger l WHERE l.user_id = u.id) AS balance, s.plan_code AS plan
         FROM users u LEFT JOIN subscriptions s ON s.user_id = u.id WHERE u.role = 'parent' ORDER BY u.created_at DESC LIMIT 100`),
  ]);
  const labels = { price: a.price, monthlyCredits: a.monthlyCredits, maxChildren: a.maxChildren, stripePrice: a.stripePrice, active: a.active, save: t.common.save };
  const stats = [
    [a.stats.users, counts?.users], [a.stats.books, counts?.books], [a.stats.heroes, counts?.heroes], [a.stats.reports, counts?.reports], [a.stats.revenue, counts?.subs],
  ] as const;
  const checklist = [
    "Revue juridique (RGPD, COPPA, droit local) avant tout lancement commercial international",
    "Validation éditoriale des fiches « Derrière la magie » par des spécialistes de la culture haïtienne",
    "Relecture des textes kreyòl par des locuteurs natifs et des enseignants",
    "Passage de Stripe en mode live (STRIPE_LIVE_ENABLED=true) seulement après tests complets en mode test",
    "Stockage S3 configuré (le disque de Render n'est pas persistant)",
    "Revue des conditions d'utilisation des fournisseurs d'IA pour les contenus destinés aux enfants",
  ];

  return (
    <div className="container-r py-14">
      <h1 className="h-display text-4xl">{a.title}</h1>
      <nav className="mt-4 flex flex-wrap gap-2 text-sm">
        {[["#integrations", a.integrations], ["#plans", a.plans], ["#catalogue", a.stories], ["#culture", a.culture], ["#reports", a.reports], ["#users", a.users]].map(([h, l]) => <a key={h} href={h} className="chip text-creme/80 hover:text-or">{l}</a>)}
      </nav>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
        {stats.map(([label, value]) => <div key={label} className="card p-5 text-center"><p className="font-display text-4xl text-or">{value ?? 0}</p><p className="text-sm text-creme/70">{label}</p></div>)}
      </div>

      <div className="mt-8 grid gap-6">
        <Card title={a.integrations} id="integrations">
          <ul className="grid gap-3 md:grid-cols-2">
            {integrations.map((i) => (
              <li key={i.key} className="rounded-xl bg-black/20 p-4 text-sm">
                <div className="flex items-center justify-between gap-2"><strong>{t.status.service[i.key]}</strong>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${i.configured ? "bg-turquoise/30 text-turquoise" : "bg-white/10 text-creme/60"}`}>{i.configured ? `${a.configured}${i.mode ? ` · ${i.mode}` : ""}` : a.notConfigured}</span></div>
                <p className="mt-1 text-xs text-creme/60">{i.provider}</p>{i.note && <p className="mt-1 text-xs text-creme/70">{i.note}</p>}
              </li>
            ))}
          </ul>
        </Card>

        <Card title={a.launchChecklist}><ul className="space-y-1 text-sm text-creme/80">{checklist.map((c) => <li key={c}>☐ {c}</li>)}</ul></Card>

        <Card title={`${a.plans} · ${a.packs}`} id="plans">
          <div className="space-y-4">
            {plans.map((p) => <PlanEditor key={p.code} labels={labels} plan={{ ...p, name: tr(p.data.name, locale), pdfExport: p.data.pdfExport, aiIllustrations: p.data.aiIllustrations }} />)}
            {packs.map((p) => <PackEditor key={p.code} labels={labels} pack={p} />)}
          </div>
        </Card>

        <Card title={a.stories} id="catalogue">
          <ul className="divide-y divide-white/10">
            {stories.map((s) => (
              <li key={s.slug} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <span><Link href={`/livres/${s.slug}`} className="font-semibold hover:text-or">{tr(s.title, locale)}</Link> <span className="text-xs text-creme/50">{s.collection} · v{s.version}</span></span>
                <ActionButton url={`/api/admin/stories/${s.slug}`} method="PATCH" body={{ published: !s.published }} label={s.published ? `✓ ${a.published}` : `○ ${a.published}`} className={s.published ? "btn-gold py-1 text-xs" : "btn-ghost py-1 text-xs"} />
              </li>
            ))}
          </ul>
          <h3 className="mt-6 font-semibold">{a.importStory}</h3>
          <p className="mb-3 text-xs text-creme/60">Format : voir docs/CONTENT.md. La structure (nœuds, choix, fins) et les références culturelles sont validées.</p>
          <StoryImport labels={{ importStory: a.importStory, import: a.import }} />
        </Card>

        <Card title={a.culture} id="culture">
          <ul className="divide-y divide-white/10">
            {culture.map((c) => (
              <li key={c.slug} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                <span className="max-w-2xl"><strong>{tr(c.title, locale)}</strong> <span className="text-xs text-creme/50">({c.sources.length} sources)</span><br /><span className="text-creme/60">{tr(c.body, locale).slice(0, 140)}…</span></span>
                <span className="flex items-center gap-2">
                  <span className={`text-xs font-bold ${c.reviewStatus === "validated" ? "text-turquoise" : c.reviewStatus === "rejected" ? "text-red-300" : "text-or"}`}>{c.reviewStatus}</span>
                  {c.reviewStatus !== "validated" && <ActionButton url={`/api/admin/culture/${c.slug}`} method="PATCH" body={{ status: "validated" }} label={a.markValidated} className="btn-gold py-1 text-xs" />}
                  {c.reviewStatus !== "to_verify" && <ActionButton url={`/api/admin/culture/${c.slug}`} method="PATCH" body={{ status: "to_verify" }} label={a.markToVerify} className="btn-ghost py-1 text-xs" />}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title={a.reports} id="reports">
          {reports.length === 0 ? <p className="text-creme/60">—</p> : (
            <ul className="space-y-3">
              {reports.map((r) => (
                <li key={r.id} className="rounded-xl bg-black/20 p-4 text-sm">
                  <p><strong>{t.reader.reportReasons[r.reason as keyof typeof t.reader.reportReasons]}</strong> · {r.title ?? "—"} {r.page_id && <code className="text-xs">#{r.page_id}</code>}</p>
                  {r.details && <p className="mt-1 text-creme/70">« {r.details} »</p>}
                  {r.hidden_image && (
                    <div className="mt-3 flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r.hidden_image} alt="" className="h-16 w-24 rounded-lg object-cover opacity-80" />
                      <span className="text-xs text-creme/60">{a.imageHidden}</span>
                    </div>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <ActionButton url={`/api/admin/reports/${r.id}`} method="PATCH" body={{ status: "resolved" }} label={a.resolve} className="btn-gold py-1 text-xs" />
                    <ActionButton url={`/api/admin/reports/${r.id}`} method="PATCH" body={{ status: "dismissed" }} label={a.dismiss} className="btn-ghost py-1 text-xs" />
                    {r.book_id && r.book_status !== "hidden" && <ActionButton url={`/api/admin/books/${r.book_id}`} method="PATCH" body={{ status: "hidden" }} label={a.hideBook} className="btn-danger py-1 text-xs" />}
                    {r.book_id && r.page_id && r.hidden_image && <ActionButton url={`/api/admin/books/${r.book_id}/pages/${r.page_id}`} method="PATCH" body={{ action: "restore_image" }} label={a.restoreImage} className="btn-ghost py-1 text-xs" />}
                    {r.book_id && r.book_status !== "ready" && <ActionButton url={`/api/admin/books/${r.book_id}`} method="PATCH" body={{ status: "ready" }} label="✓ OK" className="btn-ghost py-1 text-xs" />}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title={a.users} id="users">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-creme/50"><tr><th className="py-2">E-mail</th><th>Formule</th><th>Livres</th><th>Crédits</th><th>{a.grant}</th></tr></thead>
              <tbody className="divide-y divide-white/10">
                {users.map((u) => (
                  <tr key={u.id}><td className="py-2">{u.email}</td><td>{u.plan ?? "decouverte"}</td><td>{u.books}</td><td>{u.balance}</td><td><GrantCredits userId={u.id} /></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
