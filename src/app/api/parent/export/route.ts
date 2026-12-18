import { requireParentUnlocked } from "@/lib/server/auth";
import { handler } from "@/lib/server/http";
import { query } from "@/lib/server/db";

/** Export de toutes les données du compte (droit d'accès / portabilité). */
export const GET = handler(async () => {
  const user = await requireParentUnlocked();
  const [account, children, heroes, books, credits, subscription, reports, requests] = await Promise.all([
    query("SELECT id, email, display_name, role, locale, created_at FROM users WHERE id = $1", [user.id]),
    query("SELECT id, nickname, age_band, created_at FROM child_profiles WHERE user_id = $1", [user.id]),
    query("SELECT * FROM heroes WHERE user_id = $1", [user.id]),
    query("SELECT id, story_slug, locale, length, title, selections, content, progress, created_at FROM books WHERE user_id = $1", [user.id]),
    query("SELECT delta, reason, created_at FROM credit_ledger WHERE user_id = $1 ORDER BY id", [user.id]),
    query("SELECT plan_code, status, current_period_end FROM subscriptions WHERE user_id = $1", [user.id]),
    query("SELECT book_id, page_id, reason, details, status, created_at FROM reports WHERE user_id = $1", [user.id]),
    query("SELECT kind, item_code, status, created_at FROM purchase_requests WHERE user_id = $1", [user.id]),
  ]);
  const data = { exportedAt: new Date().toISOString(), account: account[0], children, heroes, books, credits, subscription, reports, requests };
  return new Response(JSON.stringify(data, null, 2), {
    headers: { "content-type": "application/json", "content-disposition": 'attachment; filename="revora-mes-donnees.json"' },
  });
});
