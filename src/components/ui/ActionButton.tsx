"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** Bouton générique qui appelle une route API puis rafraîchit la page (ou redirige). */
export function ActionButton({
  url, method = "POST", body, label, className = "btn-gold", confirm, redirectTo, successLabel, typedConfirm,
}: {
  url: string; method?: string; body?: unknown; label: string; className?: string; confirm?: string; redirectTo?: string; successLabel?: string; typedConfirm?: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  async function run() {
    if (typedConfirm) {
      const v = window.prompt(confirm ?? "");
      if (v?.trim().toUpperCase() !== typedConfirm) return;
    } else if (confirm && !window.confirm(confirm)) return;
    setBusy(true);
    setMsg(null);
    const res = await fetch(url, { method, headers: { "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setMsg(data.message ?? "Erreur");
    if (data.url) return void (window.location.href = data.url);
    if (redirectTo) return void (window.location.href = redirectTo);
    if (successLabel) setMsg(successLabel);
    router.refresh();
  }
  return (
    <span className="inline-flex flex-col gap-1">
      <button type="button" className={className} disabled={busy} onClick={run}>{busy ? "…" : label}</button>
      {msg && <span className="text-xs text-or">{msg}</span>}
    </span>
  );
}
