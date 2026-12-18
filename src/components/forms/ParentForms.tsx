"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

async function send(url: string, body: unknown) {
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

export function UnlockForm({ labels, next }: { labels: { prompt: string; unlock: string; wrong: string }; next?: string }) {
  const router = useRouter();
  const [err, setErr] = useState(false);
  const [busy, setBusy] = useState(false);
  return (
    <form className="card-paper mx-auto max-w-md space-y-4 p-8" onSubmit={async (e) => {
      e.preventDefault();
      setBusy(true);
      const r = await send("/api/parent/unlock", { secret: new FormData(e.currentTarget).get("secret") });
      setBusy(false);
      if (!r.ok) return setErr(true);
      if (next && next.startsWith("/") && !next.startsWith("//")) window.location.href = next;
      else router.refresh();
    }}>
      <p className="text-sm text-nuit/80">{labels.prompt}</p>
      <input name="secret" type="password" required autoFocus className="input" autoComplete="current-password" aria-label={labels.prompt} />
      {err && <p role="alert" className="text-sm text-red-700">{labels.wrong}</p>}
      <button className="btn-violet w-full" disabled={busy}>🔓 {labels.unlock}</button>
    </form>
  );
}

export function AddChildForm({ labels, bands }: { labels: { nickname: string; ageBand: string; add: string }; bands: { id: string; label: string }[] }) {
  const router = useRouter();
  const [err, setErr] = useState<string | null>(null);
  return (
    <form className="mt-4 grid gap-3 sm:grid-cols-[1fr_160px_auto]" onSubmit={async (e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      const form = e.currentTarget;
      const r = await send("/api/children", { nickname: f.get("nickname"), ageBand: f.get("ageBand") });
      if (!r.ok) return setErr(r.data.message ?? "Erreur");
      setErr(null);
      form.reset();
      router.refresh();
    }}>
      <input name="nickname" required maxLength={24} placeholder={labels.nickname} aria-label={labels.nickname} className="input" autoComplete="off" />
      <select name="ageBand" className="input" aria-label={labels.ageBand} defaultValue="6-8">
        {bands.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
      </select>
      <button className="btn-gold">+ {labels.add}</button>
      {err && <p role="alert" className="text-sm text-red-300 sm:col-span-3">{err}</p>}
    </form>
  );
}

export function PinForm({ labels }: { labels: { set: string; saved: string } }) {
  const [msg, setMsg] = useState<string | null>(null);
  return (
    <form className="mt-3 flex flex-wrap gap-3" onSubmit={async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const r = await send("/api/parent/pin", { pin: new FormData(form).get("pin") });
      setMsg(r.ok ? labels.saved : r.data.message ?? "Erreur");
      if (r.ok) form.reset();
    }}>
      <input name="pin" inputMode="numeric" pattern="\d{4,6}" required maxLength={6} placeholder="••••" aria-label={labels.set} className="input w-32 tracking-[.4em]" />
      <button className="btn-violet">{labels.set}</button>
      {msg && <span role="status" className="self-center text-sm text-or">{msg}</span>}
    </form>
  );
}
