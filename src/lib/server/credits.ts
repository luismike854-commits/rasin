import type { PoolClient } from "pg";
import type { LText } from "@/lib/i18n/locales";
import { one, query } from "./db";
import { HttpError } from "./auth";

export async function creditBalance(userId: string): Promise<number> {
  const row = await one<{ balance: string }>("SELECT COALESCE(SUM(delta), 0) AS balance FROM credit_ledger WHERE user_id = $1", [userId]);
  return Number(row?.balance ?? 0);
}

/** Ajoute des crédits. `ref` rend l'opération idempotente (ex. identifiant de facture Stripe). */
export async function grantCredits(userId: string, amount: number, reason: string, ref?: string, client?: PoolClient): Promise<boolean> {
  const sql = `INSERT INTO credit_ledger(user_id, delta, reason, ref) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING RETURNING id`;
  const params = [userId, amount, reason, ref ?? null];
  const rows = client ? (await client.query(sql, params)).rows : await query(sql, params);
  return rows.length > 0;
}

/** Débite des crédits dans une transaction ; verrouille l'utilisateur pour éviter les doubles dépenses. */
export async function spendCredits(client: PoolClient, userId: string, amount: number, reason: string, ref?: string): Promise<void> {
  if (amount <= 0) return;
  await client.query("SELECT id FROM users WHERE id = $1 FOR UPDATE", [userId]);
  const { rows } = await client.query<{ balance: string }>("SELECT COALESCE(SUM(delta),0) AS balance FROM credit_ledger WHERE user_id = $1", [userId]);
  if (Number(rows[0].balance) < amount) throw new HttpError(402, "insufficient_credits", "Crédits insuffisants");
  await client.query("INSERT INTO credit_ledger(user_id, delta, reason, ref) VALUES ($1, $2, $3, $4)", [userId, -amount, reason, ref ?? null]);
}

export type PlanRow = {
  code: string; sort_order: number; price_cents: number; currency: string; interval: string | null;
  monthly_credits: number; signup_credits: number; max_children: number; stripe_price_id: string | null; active: boolean;
  data: { name: LText; description: LText; features: LText[]; pdfExport: boolean; aiIllustrations: boolean };
};

export async function currentPlan(userId: string): Promise<{ plan: PlanRow; status: string | null; periodEnd: string | null }> {
  const sub = await one<{ plan_code: string; status: string; current_period_end: string | null }>(
    "SELECT plan_code, status, current_period_end FROM subscriptions WHERE user_id = $1",
    [userId]
  );
  const active = sub && ["active", "trialing", "past_due"].includes(sub.status);
  const code = active ? sub!.plan_code : "decouverte";
  const plan = await one<PlanRow>("SELECT * FROM plans WHERE code = $1", [code]);
  if (!plan) throw new Error(`Formule introuvable : ${code}`);
  return { plan, status: sub?.status ?? null, periodEnd: sub?.current_period_end ?? null };
}
