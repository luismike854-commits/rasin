import Stripe from "stripe";
import { HttpError, type User } from "./auth";
import { one, query, tx } from "./db";
import { grantCredits, type PlanRow } from "./credits";

/**
 * Intégration Stripe.
 * - Sans STRIPE_SECRET_KEY : paiements désactivés (affiché clairement dans l'interface).
 * - Clé de test (sk_test_…) : mode test, aucune transaction réelle.
 * - Clé live (sk_live_…) : refusée tant que STRIPE_LIVE_ENABLED=true n'est pas défini explicitement
 *   (après validation juridique et comptable).
 */
export function stripeMode(): "off" | "test" | "live" | "live_blocked" {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return "off";
  if (key.startsWith("sk_test_") || key.startsWith("rk_test_")) return "test";
  return process.env.STRIPE_LIVE_ENABLED === "true" ? "live" : "live_blocked";
}

let client: Stripe | null = null;
export function stripe(): Stripe {
  const mode = stripeMode();
  if (mode === "off") throw new HttpError(503, "payments_off", "Les paiements ne sont pas encore configurés.");
  if (mode === "live_blocked") throw new HttpError(503, "payments_live_blocked", "Clé Stripe live détectée mais STRIPE_LIVE_ENABLED n'est pas activé.");
  client ??= new Stripe(process.env.STRIPE_SECRET_KEY!);
  return client;
}

function appUrl(): string {
  return (process.env.APP_URL || "http://localhost:3000").replace(/\/$/, "");
}

async function customerFor(user: User): Promise<string> {
  const sub = await one<{ stripe_customer_id: string | null }>("SELECT stripe_customer_id FROM subscriptions WHERE user_id = $1", [user.id]);
  if (sub?.stripe_customer_id) return sub.stripe_customer_id;
  const existing = await one<{ value: { id: string } }>("SELECT value FROM app_settings WHERE key = $1", [`stripe_customer:${user.id}`]);
  if (existing) return existing.value.id;
  // Seul l'e-mail du parent est transmis à Stripe ; aucune donnée d'enfant.
  const customer = await stripe().customers.create({ email: user.email, metadata: { userId: user.id } });
  await query("INSERT INTO app_settings(key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value", [
    `stripe_customer:${user.id}`, JSON.stringify({ id: customer.id }),
  ]);
  return customer.id;
}

/** Crée une session Stripe Checkout (abonnement ou pack de crédits). L'appelant doit avoir validé le contrôle parental. */
export async function createCheckout(user: User, kind: "plan" | "credit_pack", code: string): Promise<string> {
  const s = stripe();
  const customer = await customerFor(user);
  if (kind === "plan") {
    const plan = await one<PlanRow>("SELECT * FROM plans WHERE code = $1 AND active", [code]);
    if (!plan || plan.price_cents === 0) throw new HttpError(404, "not_found", "Formule introuvable");
    if (!plan.stripe_price_id) throw new HttpError(503, "price_missing", "Aucun prix Stripe n'est associé à cette formule (administration).");
    const session = await s.checkout.sessions.create({
      mode: "subscription",
      customer,
      line_items: [{ price: plan.stripe_price_id, quantity: 1 }],
      success_url: `${appUrl()}/abonnements?paiement=ok`,
      cancel_url: `${appUrl()}/abonnements?paiement=annule`,
      client_reference_id: user.id,
      metadata: { userId: user.id, kind: "plan", code },
      subscription_data: { metadata: { userId: user.id, plan: code } },
    });
    return session.url!;
  }
  const pack = await one<{ code: string; credits: number; price_cents: number; currency: string; stripe_price_id: string | null }>(
    "SELECT * FROM credit_packs WHERE code = $1 AND active", [code]
  );
  if (!pack) throw new HttpError(404, "not_found", "Pack introuvable");
  const session = await s.checkout.sessions.create({
    mode: "payment",
    customer,
    line_items: [pack.stripe_price_id
      ? { price: pack.stripe_price_id, quantity: 1 }
      : { quantity: 1, price_data: { currency: pack.currency, unit_amount: pack.price_cents, product_data: { name: `RÈVORA — ${pack.credits} crédits` } } }],
    success_url: `${appUrl()}/abonnements?paiement=ok`,
    cancel_url: `${appUrl()}/abonnements?paiement=annule`,
    client_reference_id: user.id,
    metadata: { userId: user.id, kind: "credit_pack", code },
  });
  return session.url!;
}

export async function createPortal(user: User): Promise<string> {
  const customer = await customerFor(user);
  const session = await stripe().billingPortal.sessions.create({ customer, return_url: `${appUrl()}/parents` });
  return session.url;
}

export async function cancelSubscription(userId: string): Promise<void> {
  const sub = await one<{ stripe_subscription_id: string | null }>("SELECT stripe_subscription_id FROM subscriptions WHERE user_id = $1", [userId]);
  if (sub?.stripe_subscription_id && stripeMode() !== "off") await stripe().subscriptions.cancel(sub.stripe_subscription_id);
}

type SubLike = { id: string; status: string; customer: string | { id: string }; metadata: Record<string, string>; items?: { data: { current_period_end?: number; price?: { id: string } }[] } };

async function syncSubscription(sub: SubLike): Promise<void> {
  const userId = sub.metadata?.userId;
  if (!userId) return;
  const priceId = sub.items?.data[0]?.price?.id;
  const plan = (priceId && (await one<{ code: string }>("SELECT code FROM plans WHERE stripe_price_id = $1", [priceId])))
    || (sub.metadata.plan ? { code: sub.metadata.plan } : null);
  if (!plan) return;
  const end = sub.items?.data[0]?.current_period_end;
  await query(
    `INSERT INTO subscriptions(user_id, plan_code, status, stripe_customer_id, stripe_subscription_id, current_period_end, updated_at)
     VALUES ($1,$2,$3,$4,$5,$6, now())
     ON CONFLICT (user_id) DO UPDATE SET plan_code = EXCLUDED.plan_code, status = EXCLUDED.status, stripe_customer_id = EXCLUDED.stripe_customer_id,
       stripe_subscription_id = EXCLUDED.stripe_subscription_id, current_period_end = EXCLUDED.current_period_end, updated_at = now()`,
    [userId, plan.code, sub.status, typeof sub.customer === "string" ? sub.customer : sub.customer.id, sub.id, end ? new Date(end * 1000) : null]
  );
}

/** Traite un événement webhook vérifié. Idempotent grâce à la table stripe_events et aux références du grand livre. */
export async function handleStripeEvent(event: { id: string; type: string; data: { object: unknown } }): Promise<void> {
  const fresh = await one("INSERT INTO stripe_events(id, type) VALUES ($1,$2) ON CONFLICT DO NOTHING RETURNING id", [event.id, event.type]);
  if (!fresh) return;
  const obj = event.data.object as Record<string, unknown>;
  switch (event.type) {
    case "checkout.session.completed": {
      const meta = (obj.metadata ?? {}) as Record<string, string>;
      if (meta.kind === "credit_pack" && obj.payment_status === "paid") {
        const pack = await one<{ credits: number }>("SELECT credits FROM credit_packs WHERE code = $1", [meta.code]);
        if (pack) await grantCredits(meta.userId, pack.credits, "credit_pack", `checkout:${obj.id}`);
      }
      if (meta.kind === "plan" && typeof obj.subscription === "string") {
        await syncSubscription((await stripe().subscriptions.retrieve(obj.subscription)) as unknown as SubLike);
      }
      break;
    }
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
      await syncSubscription(obj as unknown as SubLike);
      break;
    case "invoice.paid": {
      // Crédits mensuels de l'abonnement, une fois par facture.
      const parent = obj.parent as { subscription_details?: { subscription?: string | { id: string } } } | null;
      const raw = parent?.subscription_details?.subscription;
      const subId = typeof raw === "string" ? raw : raw?.id;
      if (!subId) break;
      await tx(async (c) => {
        const { rows } = await c.query<{ user_id: string; monthly_credits: number }>(
          "SELECT s.user_id, p.monthly_credits FROM subscriptions s JOIN plans p ON p.code = s.plan_code WHERE s.stripe_subscription_id = $1", [subId]
        );
        if (rows[0]) await grantCredits(rows[0].user_id, rows[0].monthly_credits, "monthly_credits", `invoice:${obj.id}`, c);
      });
      break;
    }
  }
}
