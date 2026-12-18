"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/i18n";

type L = Dict["reader"]["illus"];
type Job = { id: string; status: "queued" | "running" | "done" | "partial" | "failed"; total: number; done: number; failed: number; credits: number; refunded: boolean };
type Offer = { configured: boolean; planAllowed: boolean; missing: number; cost: number; job: Job | null };

const fill = (s: string, v: Record<string, number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
const active = (j: Job | null | undefined) => j?.status === "queued" || j?.status === "running";

/** Panneau de génération des illustrations IA : état, coût, validation parentale, progression. */
export function IllustrationsPanel({ bookId, labels: t, onClose }: { bookId: string; labels: L; onClose: () => void }) {
  const router = useRouter();
  const [offer, setOffer] = useState<Offer | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);
  const [busy, setBusy] = useState(false);
  const wasActive = useRef(false);

  const load = useCallback(async () => {
    const res = await fetch(`/api/books/${bookId}/illustrations`, { cache: "no-store" });
    if (!res.ok) return setError(t.errors.other);
    const data = (await res.json()) as Offer;
    setOffer(data);
    // Fin de génération : on recharge le livre pour afficher les nouvelles images.
    if (wasActive.current && !active(data.job)) router.refresh();
    wasActive.current = active(data.job);
  }, [bookId, router, t.errors.other]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    if (!active(offer?.job)) return;
    const id = setInterval(load, 3000);
    return () => clearInterval(id);
  }, [offer?.job, load]);

  async function start() {
    setBusy(true); setError(null);
    const res = await fetch(`/api/books/${bookId}/illustrations`, { method: "POST" });
    setBusy(false);
    if (res.ok) return load();
    const { error: code } = (await res.json().catch(() => ({}))) as { error?: string };
    if (code === "parent_lock") return setLocked(true);
    setError(t.errors[code as keyof L["errors"]] ?? t.errors.other);
    load();
  }

  const job = offer?.job;
  const running = active(job);
  return (
    <div role="dialog" aria-modal="true" aria-label={t.title} className="fixed inset-0 z-50 grid place-items-center bg-nuit/80 p-4 backdrop-blur" data-illustrations-panel>
      <div className="card w-full max-w-md space-y-4 p-6">
        <h2 className="font-display text-2xl">✦ {t.title}</h2>
        <p className="text-sm text-creme/70">{t.intro}</p>
        {!offer ? <p className="text-creme/60">…</p> : (
          <div className="space-y-3 text-sm" aria-live="polite">
            {running && job && (
              <div>
                <p className="font-semibold text-or" data-illus-progress>{fill(t.progress, { done: job.done + job.failed, total: job.total })}</p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-creme/10">
                  <div className="h-full bg-or transition-all" style={{ width: `${Math.round(((job.done + job.failed) / Math.max(1, job.total)) * 100)}%` }} />
                </div>
                <p className="mt-2 text-creme/60">{t.keepReading}</p>
              </div>
            )}
            {!running && job?.status === "done" && <p className="text-turquoise-light" data-illus-result="done">{t.done}</p>}
            {!running && job?.status === "partial" && <p className="text-or" data-illus-result="partial">{fill(t.partial, { done: job.done, failed: job.failed })}</p>}
            {!running && job?.status === "failed" && (
              <p className="text-or" data-illus-result="failed">{t.failed} {job.refunded && fill(t.refunded, { n: job.credits })}</p>
            )}
            {!running && (
              !offer.configured ? <p className="text-creme/70">◇ {t.notConfigured}</p>
              : !offer.planAllowed ? <p>{t.planOnly} <Link href="/abonnements" className="text-or underline">{t.seePlans}</Link></p>
              : offer.missing === 0 ? <p className="text-creme/70">{t.complete}</p>
              : (
                <>
                  <p data-illus-cost={offer.cost}>{offer.cost > 0 ? fill(t.cost, { n: offer.cost, p: offer.missing }) : fill(t.free, { p: offer.missing })}</p>
                  {offer.cost > 0 && <p className="text-xs text-creme/60">{t.refundNote}</p>}
                  {locked ? (
                    <p>{t.locked} <Link href={`/parents?next=/lire/${bookId}`} className="text-or underline">{t.unlock}</Link></p>
                  ) : (
                    <button type="button" className="btn-gold" disabled={busy} onClick={start}>✦ {t.start}</button>
                  )}
                </>
              )
            )}
            {error && <p role="alert" className="text-or">{error}</p>}
          </div>
        )}
        <div className="flex justify-end"><button type="button" onClick={onClose} className="btn-ghost">{t.close}</button></div>
      </div>
    </div>
  );
}
