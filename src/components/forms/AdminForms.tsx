"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

async function call(url: string, method: string, body: unknown) {
  const res = await fetch(url, { method, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  return res.ok ? null : (data.message ?? "Erreur");
}

function useSubmit() {
  const router = useRouter();
  const [msg, setMsg] = useState<string | null>(null);
  return { msg, async run(url: string, method: string, body: unknown, okMsg = "✓") { const e = await call(url, method, body); setMsg(e ?? okMsg); if (!e) router.refresh(); } };
}

type PlanEdit = { code: string; name: string; price_cents: number; monthly_credits: number; signup_credits: number; max_children: number; stripe_price_id: string | null; active: boolean; pdfExport: boolean; aiIllustrations: boolean };

export function PlanEditor({ plan, labels }: { plan: PlanEdit; labels: Record<string, string> }) {
  const { msg, run } = useSubmit();
  return (
    <form className="grid gap-3 rounded-xl bg-black/20 p-4 text-sm sm:grid-cols-4" onSubmit={(e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      run(`/api/admin/plans/${plan.code}`, "PUT", {
        priceCents: Number(f.get("price")), monthlyCredits: Number(f.get("monthly")), signupCredits: Number(f.get("signup")), maxChildren: Number(f.get("children")),
        stripePriceId: String(f.get("stripe") ?? ""), active: f.get("active") === "on", pdfExport: f.get("pdf") === "on", aiIllustrations: f.get("ai") === "on",
      });
    }}>
      <p className="font-display text-lg text-or sm:col-span-4">{plan.name} <code className="text-xs text-creme/50">{plan.code}</code></p>
      <label>{labels.price}<input name="price" type="number" min={0} defaultValue={plan.price_cents} className="input mt-1" /></label>
      <label>{labels.monthlyCredits}<input name="monthly" type="number" min={0} defaultValue={plan.monthly_credits} className="input mt-1" /></label>
      <label>Bonus<input name="signup" type="number" min={0} defaultValue={plan.signup_credits} className="input mt-1" /></label>
      <label>{labels.maxChildren}<input name="children" type="number" min={1} defaultValue={plan.max_children} className="input mt-1" /></label>
      <label className="sm:col-span-2">{labels.stripePrice}<input name="stripe" defaultValue={plan.stripe_price_id ?? ""} placeholder="price_…" className="input mt-1" /></label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <label className="flex items-center gap-2"><input type="checkbox" name="active" defaultChecked={plan.active} /> {labels.active}</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="pdf" defaultChecked={plan.pdfExport} /> PDF</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="ai" defaultChecked={plan.aiIllustrations} /> Illustrations IA</label>
      </div>
      <div className="flex items-center gap-3 sm:col-span-4"><button className="btn-gold py-2">{labels.save}</button>{msg && <span role="status" className="text-or">{msg}</span>}</div>
    </form>
  );
}

export function PackEditor({ pack, labels }: { pack: { code: string; credits: number; price_cents: number; stripe_price_id: string | null; active: boolean }; labels: Record<string, string> }) {
  const { msg, run } = useSubmit();
  return (
    <form className="grid gap-3 rounded-xl bg-black/20 p-4 text-sm sm:grid-cols-5" onSubmit={(e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      run(`/api/admin/packs/${pack.code}`, "PUT", { credits: Number(f.get("credits")), priceCents: Number(f.get("price")), stripePriceId: String(f.get("stripe") ?? ""), active: f.get("active") === "on" });
    }}>
      <p className="self-center font-semibold text-or">{pack.code}</p>
      <label>Crédits<input name="credits" type="number" min={1} defaultValue={pack.credits} className="input mt-1" /></label>
      <label>{labels.price}<input name="price" type="number" min={50} defaultValue={pack.price_cents} className="input mt-1" /></label>
      <label>{labels.stripePrice}<input name="stripe" defaultValue={pack.stripe_price_id ?? ""} placeholder="(optionnel)" className="input mt-1" /></label>
      <div className="flex items-end gap-3"><label className="flex items-center gap-2 pb-2"><input type="checkbox" name="active" defaultChecked={pack.active} /> {labels.active}</label><button className="btn-gold py-2">{labels.save}</button></div>
      {msg && <span role="status" className="text-or sm:col-span-5">{msg}</span>}
    </form>
  );
}

export function StoryImport({ labels }: { labels: { importStory: string; import: string } }) {
  const { msg, run } = useSubmit();
  const [text, setText] = useState("");
  const [jsonError, setJsonError] = useState(false);
  return (
    <div className="space-y-3">
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={6} className="input font-mono text-xs" placeholder='{ "slug": "…", "collection": "lakay", … }' aria-label={labels.importStory} />
      <div className="flex items-center gap-3">
        <button type="button" className="btn-violet" onClick={() => {
          let parsed: unknown;
          try { parsed = JSON.parse(text); } catch { return setJsonError(true); }
          setJsonError(false);
          run("/api/admin/stories/import", "POST", parsed, "✓ Importée (non publiée)");
        }}>{labels.import}</button>
        {jsonError && <span role="alert" className="text-sm text-red-300">JSON invalide</span>}
        {msg && !jsonError && <span role="status" className="text-sm text-or">{msg}</span>}
      </div>
    </div>
  );
}

export function GrantCredits({ userId }: { userId: string }) {
  const { msg, run } = useSubmit();
  return (
    <form className="flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); run(`/api/admin/users/${userId}/credits`, "POST", { amount: Number(new FormData(e.currentTarget).get("amount")) }); }}>
      <input name="amount" type="number" min={-100} max={100} defaultValue={5} className="input w-20 py-1" aria-label="Crédits" />
      <button className="btn-ghost py-1 text-xs">+</button>{msg && <span className="text-xs text-or">{msg}</span>}
    </form>
  );
}
