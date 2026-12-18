"use client";

import Link from "next/link";
import { useState } from "react";
import type { Dict } from "@/lib/i18n/dictionaries/fr";

export function AuthForm({ mode, t, next, locale }: { mode: "login" | "signup"; t: Dict["auth"]; next?: string; locale: string }) {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError(null);
    const body = mode === "login"
      ? { email: f.get("email"), password: f.get("password") }
      : { email: f.get("email"), password: f.get("password"), displayName: f.get("displayName"), guardian: f.get("guardian") === "on", terms: f.get("terms") === "on", locale };
    const res = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    setBusy(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(res.status === 401 ? t.invalid : res.status === 409 ? t.exists : data.message ?? "Erreur");
      return;
    }
    const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : mode === "signup" ? "/heros/nouveau" : "/bibliotheque";
    window.location.href = safeNext;
  }

  return (
    <form onSubmit={submit} className="card-paper space-y-5 p-8">
      {mode === "signup" && (
        <label className="block"><span className="label">{t.displayName}</span>
          <input name="displayName" required maxLength={60} className="input" autoComplete="given-name" /></label>
      )}
      <label className="block"><span className="label">{t.email}</span>
        <input name="email" type="email" required className="input" autoComplete="email" /></label>
      <label className="block"><span className="label">{t.password}</span>
        <input name="password" type="password" required minLength={mode === "signup" ? 8 : 1} className="input" autoComplete={mode === "signup" ? "new-password" : "current-password"} />
        {mode === "signup" && <span className="mt-1 block text-xs text-nuit/60">{t.passwordRule}</span>}
      </label>
      {mode === "signup" && (
        <div className="space-y-3 text-sm text-nuit/80">
          <label className="flex gap-3"><input type="checkbox" name="guardian" required className="mt-1 h-4 w-4 accent-violet" /><span>{t.guardian}</span></label>
          <label className="flex gap-3"><input type="checkbox" name="terms" required className="mt-1 h-4 w-4 accent-violet" /><span>{t.terms}</span></label>
        </div>
      )}
      {error && <p role="alert" className="rounded-lg bg-red-100 px-3 py-2 text-sm text-red-800">{error}</p>}
      <button className="btn-violet w-full py-3" disabled={busy}>{busy ? "…" : mode === "login" ? t.submitLogin : t.submitSignup}</button>
      <p className="text-center text-sm text-nuit/70">
        {mode === "login" ? t.noAccount : t.hasAccount}{" "}
        <Link className="font-semibold text-violet underline" href={mode === "login" ? "/inscription" : "/connexion"}>
          {mode === "login" ? t.submitSignup : t.submitLogin}
        </Link>
      </p>
    </form>
  );
}
