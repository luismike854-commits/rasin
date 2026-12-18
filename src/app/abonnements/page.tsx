import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { tr } from "@/lib/i18n/locales";
import { getCurrentUser } from "@/lib/server/auth";
import { query } from "@/lib/server/db";
import { creditBalance, currentPlan, type PlanRow } from "@/lib/server/credits";
import { stripeMode } from "@/lib/server/stripe";
import { ActionButton } from "@/components/ui/ActionButton";
import { DbMissing, databaseConfigured } from "@/components/ui/DbGuard";

export const metadata = { title: "Abonnements" };

function price(cents: number, currency: string, locale: string) {
  return new Intl.NumberFormat(locale === "ht" ? "fr-HT" : locale, { style: "currency", currency: currency.toUpperCase() }).format(cents / 100);
}

export default async function PlansPage({ searchParams }: { searchParams: Promise<{ paiement?: string }> }) {
  const { t, locale } = await getI18n();
  if (!databaseConfigured()) return <DbMissing message={t.errors.dbMissing} />;
  const { paiement } = await searchParams;
  const user = await getCurrentUser();
  const [plans, packs] = await Promise.all([
    query<PlanRow>("SELECT * FROM plans WHERE active ORDER BY sort_order"),
    query<{ code: string; credits: number; price_cents: number; currency: string }>("SELECT code, credits, price_cents, currency FROM credit_packs WHERE active ORDER BY price_cents"),
  ]);
  const mine = user ? await currentPlan(user.id) : null;
  const balance = user ? await creditBalance(user.id) : 0;
  const mode = stripeMode();
  const payable = mode === "test" || mode === "live";

  function BuyButton({ kind, code }: { kind: "plan" | "credit_pack"; code: string }) {
    const label = kind === "plan" ? t.plans.choose : t.plans.buy;
    if (!user) return <Link href={`/inscription?next=/abonnements`} className="btn-gold w-full">{label}</Link>;
    if (!payable) return <button type="button" className="btn-gold w-full" disabled>{label}</button>;
    if (!user.parent_unlocked) {
      return (
        <div className="flex w-full flex-col gap-2">
          <Link href="/parents?next=/abonnements" className="btn-gold w-full">🔒 {label}</Link>
          <ActionButton url="/api/parent/requests" body={{ kind, itemCode: code }} label={t.plans.requestPurchase} className="btn-ghost w-full text-sm" successLabel={t.create.requestSent} />
        </div>
      );
    }
    return <ActionButton url="/api/stripe/checkout" body={{ kind, code }} label={label} className="btn-gold w-full" />;
  }

  return (
    <div className="container-r py-14">
      <div className="text-center">
        <h1 className="h-display text-4xl sm:text-5xl">{t.plans.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-creme/70">{t.plans.intro}</p>
      </div>

      <div className="mx-auto mt-8 max-w-3xl space-y-3">
        {paiement === "ok" && <p role="status" className="rounded-xl bg-turquoise/20 px-4 py-3 text-center">✓ {t.plans.success}</p>}
        {paiement === "annule" && <p role="status" className="rounded-xl bg-white/10 px-4 py-3 text-center">{t.plans.canceled}</p>}
        {mode === "test" && <p className="rounded-xl border border-or/40 bg-or/10 px-4 py-3 text-center text-sm">🧪 {t.plans.testMode}</p>}
        {(mode === "off" || mode === "live_blocked") && <p className="rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-center text-sm">⚠ {t.plans.notConfigured}</p>}
        <p className="text-center text-sm text-creme/60">👪 {t.plans.parentRequired}</p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map((p) => {
          const current = mine?.plan.code === p.code;
          const featured = p.code === "famille";
          return (
            <div key={p.code} className={`relative flex flex-col rounded-[1.6rem] p-7 ${featured ? "bg-gradient-to-b from-violet to-nuit-600 ring-2 ring-or" : "card"}`}>
              {current && <span className="absolute -top-3 left-6 rounded-full bg-turquoise px-3 py-1 text-xs font-bold">{t.plans.current}</span>}
              <h2 className="font-display text-3xl text-or">{tr(p.data.name, locale)}</h2>
              <p className="mt-2 min-h-12 text-sm text-creme/75">{tr(p.data.description, locale)}</p>
              <p className="mt-5 font-display text-4xl">{p.price_cents === 0 ? t.plans.free : price(p.price_cents, p.currency, locale)}
                {p.interval && <span className="text-base text-creme/60"> {t.common.perMonth}</span>}</p>
              <ul className="mt-6 flex-1 space-y-2 text-sm">{p.data.features.map((f, i) => <li key={i}>✦ {tr(f, locale)}</li>)}</ul>
              <div className="mt-7">
                {p.price_cents === 0
                  ? (user ? <Link href="/creer" className="btn-ghost w-full">{t.nav.create}</Link> : <Link href="/inscription" className="btn-ghost w-full">{t.nav.signup}</Link>)
                  : current ? <span className="btn-ghost w-full opacity-70">✓ {t.plans.current}</span> : <BuyButton kind="plan" code={p.code} />}
              </div>
            </div>
          );
        })}
      </div>

      <section className="mt-16">
        <h2 className="h-display text-center text-3xl">{t.plans.packs}</h2>
        <p className="mt-2 text-center text-sm text-creme/60">{t.plans.creditsExplain}</p>
        {user && <p className="mt-1 text-center text-sm text-or">{t.parents.balance} : {balance}</p>}
        <div className="mx-auto mt-8 grid max-w-2xl gap-6 sm:grid-cols-2">
          {packs.map((k) => (
            <div key={k.code} className="card flex flex-col items-center p-6 text-center">
              <p className="font-display text-4xl text-or">{k.credits}</p>
              <p className="text-sm text-creme/70">{t.plans.credits}</p>
              <p className="mt-3 text-xl">{price(k.price_cents, k.currency, locale)}</p>
              <div className="mt-5 w-full"><BuyButton kind="credit_pack" code={k.code} /></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
