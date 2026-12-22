"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { BookContent, HeroAppearance } from "@/lib/content/types";
import { computePath, pageText, type Decisions } from "@/lib/engine/assemble";
import { narrationText } from "@/lib/engine/narration";
import type { Dict } from "@/lib/i18n";
import { Scene } from "@/components/art/Scene";
import { StoryCover } from "@/components/ui/StoryCover";
import { IllustrationsPanel } from "./IllustrationsPanel";

type Labels = Dict["reader"];
type Item = { kind: "cover" } | { kind: "page"; id: string } | { kind: "magic" } | { kind: "end" };

const SIZES = ["text-lg sm:text-xl", "text-xl sm:text-2xl", "text-2xl sm:text-3xl"];

export function Reader(props: {
  content: BookContent;
  hero: HeroAppearance;
  companion: string;
  heroName: string;
  labels: Labels;
  speechLang: string;
  bookId?: string;
  /** Aventure d'origine : choisit les décors peints qui lui correspondent. */
  storySlug?: string;
  initialDecisions?: Decisions;
  initialPageId?: string;
  narration: boolean;
  aiMode: boolean;
  demoLabel: string;
  sample?: { banner: string; ctaHref: string; ctaLabel: string };
}) {
  const { content, labels: t, bookId } = props;
  const [decisions, setDecisions] = useState<Decisions>(props.initialDecisions ?? {});
  const path = useMemo(() => computePath(content, decisions), [content, decisions]);
  const byId = useMemo(() => new Map(content.pages.map((p) => [p.id, p])), [content]);
  const lastPage = byId.get(path[path.length - 1]);
  const reachedEnd = Boolean(lastPage?.ending);
  const items: Item[] = useMemo(
    () => [{ kind: "cover" }, ...path.map((id) => ({ kind: "page" as const, id })), ...(reachedEnd ? [{ kind: "magic" as const }, { kind: "end" as const }] : [])],
    [path, reachedEnd]
  );
  const initialIndex = props.initialPageId ? Math.max(0, items.findIndex((i) => i.kind === "page" && i.id === props.initialPageId)) : 0;
  const [index, setIndex] = useState(initialIndex);
  const [dir, setDir] = useState<1 | -1>(1);
  const [size, setSize] = useState(1);
  const [fs, setFs] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [saved, setSaved] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [illusOpen, setIllusOpen] = useState(false);
  const [warning, setWarning] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const touchX = useRef<number | null>(null);

  const item = items[Math.min(index, items.length - 1)];
  const page = item.kind === "page" ? byId.get(item.id) : undefined;
  const awaitingChoice = Boolean(page?.choice && !decisions[page.choice.key]);

  useEffect(() => {
    if (!bookId) return;
    const key = `revora_warning_${bookId}`;
    const w = sessionStorage.getItem(key);
    if (w) { setWarning(w); sessionStorage.removeItem(key); }
  }, [bookId]);

  useEffect(() => {
    const s = Number(localStorage.getItem("revora_text_size"));
    if (s >= 0 && s <= 2) setSize(s);
  }, []);

  // Sauvegarde de la progression (avec un léger délai pour regrouper les changements).
  useEffect(() => {
    if (!bookId) return;
    const pageId = item.kind === "page" ? item.id : path[path.length - 1];
    const handle = setTimeout(async () => {
      const res = await fetch(`/api/books/${bookId}/progress`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ decisions, pageId, finished: item.kind === "magic" || item.kind === "end" }),
      }).catch(() => null);
      if (res?.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 1500);
      }
    }, 600);
    return () => clearTimeout(handle);
  }, [bookId, decisions, item, path]);

  const stopSpeech = useCallback(() => {
    audioRef.current?.pause();
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  const go = useCallback(
    (delta: 1 | -1) => {
      if (delta === 1 && awaitingChoice) return;
      stopSpeech();
      setDir(delta);
      setIndex((i) => Math.max(0, Math.min(items.length - 1, i + delta)));
    },
    [awaitingChoice, items.length, stopSpeech]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (reportOpen || illusOpen) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, reportOpen, illusOpen]);

  useEffect(() => {
    const onFs = () => setFs(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  function choose(key: string, optionId: string) {
    stopSpeech();
    // Les décisions situées après celle-ci sur le chemin sont réinitialisées.
    const keysAfter = new Set<string>();
    let after = false;
    for (const id of path) {
      const p = byId.get(id);
      if (p?.choice?.key === key) after = true;
      else if (after && p?.choice) keysAfter.add(p.choice.key);
    }
    const next: Decisions = Object.fromEntries(Object.entries(decisions).filter(([k]) => !keysAfter.has(k)));
    next[key] = optionId;
    setDecisions(next);
    setDir(1);
    setIndex((i) => i + 1);
  }

  function restart() {
    stopSpeech();
    setDecisions({});
    setDir(-1);
    setIndex(0);
  }

  async function toggleFullscreen() {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await rootRef.current?.requestFullscreen?.().catch(() => {});
  }

  function speakWithBrowser(text: string) {
    if (!("speechSynthesis" in window)) return setSpeaking(false);
    const u = new SpeechSynthesisUtterance(text);
    u.lang = props.speechLang;
    const voice = window.speechSynthesis.getVoices().find((v) => v.lang.startsWith(props.speechLang.slice(0, 2)));
    if (voice) u.voice = voice;
    u.rate = 0.92;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  }

  async function speak() {
    if (speaking) return stopSpeech();
    const text = narrationText(content, item, decisions, t.theEnd);
    if (!text) return;
    if (props.narration && bookId) {
      setSpeaking(true);
      try {
        const res = await fetch("/api/tts", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ bookId, part: item, decisions }),
        });
        if (!res.ok) throw new Error(String(res.status));
        const url = URL.createObjectURL(await res.blob());
        const audio = new Audio(url);
        audioRef.current = audio;
        audio.onended = () => { setSpeaking(false); URL.revokeObjectURL(url); };
        await audio.play();
        return;
      } catch {
        // Service indisponible (voix manquante, quota, réseau…) : on le dit et on bascule sur la voix du navigateur.
        setNotice(t.narrationFallback);
        setSpeaking(false);
      }
    }
    speakWithBrowser(text);
  }

  const pageNumber = item.kind === "page" ? path.indexOf(item.id) + 1 : null;
  const anim = dir === 1 ? "animate-pagein" : "animate-pageinback";

  return (
    <div ref={rootRef} className={`relative flex flex-col bg-nuit ${fs ? "h-screen overflow-auto p-3 sm:p-6" : ""}`}>
      {props.sample && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-or/40 bg-or/10 px-4 py-3 text-sm">
          <span>✦ {props.sample.banner}</span>
          <Link href={props.sample.ctaHref} className="btn-gold py-1.5">{props.sample.ctaLabel}</Link>
        </div>
      )}

      {warning && (
        <div role="status" className="mb-4 flex items-start justify-between gap-3 rounded-2xl border border-or/40 bg-or/10 px-4 py-3 text-sm no-print">
          <span>⚠ {warning}</span>
          <button type="button" className="text-or" onClick={() => setWarning(null)} aria-label="OK">✕</button>
        </div>
      )}

      {notice && (
        <div role="status" className="mb-4 flex items-start justify-between gap-3 rounded-2xl border border-or/30 bg-or/10 px-4 py-2 text-sm no-print">
          <span>♪ {notice}</span>
          <button type="button" className="text-or" onClick={() => setNotice(null)} aria-label="OK">✕</button>
        </div>
      )}

      {/* Barre d'outils */}
      <div className="no-print mb-4 flex flex-wrap items-center gap-2 text-sm">
        {bookId && <Link href="/bibliotheque" className="btn-ghost px-3 py-1.5">← {t.backToLibrary}</Link>}
        <span className="chip border-creme/20 text-creme/70" title={props.aiMode ? undefined : props.demoLabel}>
          {props.aiMode ? "✦ IA" : `◇ ${props.demoLabel}`}
        </span>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {saved && <span className="text-xs text-turquoise-light">✓ {t.saved}</span>}
          <div className="flex items-center rounded-full border border-creme/20" role="group" aria-label={t.textSize}>
            {[0, 1, 2].map((s) => (
              <button key={s} type="button" aria-pressed={size === s} onClick={() => { setSize(s); localStorage.setItem("revora_text_size", String(s)); }}
                className={`px-2.5 py-1.5 font-display font-bold ${size === s ? "text-or" : "text-creme/60"}`} style={{ fontSize: 12 + s * 3 }}>A</button>
            ))}
          </div>
          <button type="button" onClick={speak} className="btn-ghost px-3 py-1.5" title={props.narration ? undefined : t.browserVoice}>
            {speaking ? `■ ${t.stop}` : `♪ ${t.listen}`}
          </button>
          <button type="button" onClick={toggleFullscreen} className="btn-ghost px-3 py-1.5">{fs ? t.exitFullscreen : `⤢ ${t.fullscreen}`}</button>
          {bookId && <Link href={`/lire/${bookId}/imprimer`} className="btn-ghost px-3 py-1.5">⇩ {t.exportPdf}</Link>}
          {bookId && <button type="button" onClick={() => setIllusOpen(true)} className="btn-ghost px-3 py-1.5" data-illus-open>✦ {t.illus.button}</button>}
          {bookId && <button type="button" onClick={() => setReportOpen(true)} className="btn-ghost px-3 py-1.5" aria-label={t.report}>⚑</button>}
        </div>
      </div>

      {/* Double page */}
      <div
        className="relative mx-auto w-full max-w-6xl [perspective:1600px]"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <div key={`${index}-${item.kind}`} className={`${anim} grid overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,.9)] ring-1 ring-or/25 md:grid-cols-2`}>
          {item.kind === "cover" && (
            <>
              <div className="md:border-r md:border-or/20"><StoryCover slug={props.storySlug} title={content.title} subtitle={content.subtitle} scene={content.coverScene} theme={content.theme} hero={props.hero} companion={props.companion} size="lg" /></div>
              <div className="flex flex-col justify-center gap-4 bg-creme p-8 text-nuit sm:p-12">
                <p className="text-xs font-bold uppercase tracking-[.3em] text-violet">RÈVORA</p>
                <h1 className="font-display text-4xl font-semibold leading-tight">{content.title}</h1>
                <p className="font-display text-xl italic text-violet-dark">{content.subtitle}</p>
                <button type="button" onClick={() => go(1)} className="btn-violet mt-6 self-start px-6 py-3">{t.page} 1 →</button>
                <p className="text-xs text-nuit/50 md:hidden">{t.swipeHint}</p>
              </div>
            </>
          )}

          {item.kind === "page" && page && (
            <>
              <div className="relative aspect-[8/5] md:aspect-auto md:min-h-[520px]">
                {page.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={page.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
                ) : (
                  <Scene scene={page.scene} pose={page.pose} story={props.storySlug} hero={props.hero} companion={props.companion} className="absolute inset-0 h-full w-full" />
                )}
              </div>
              <div className="relative flex flex-col bg-creme p-6 text-nuit sm:p-10">
                <div className="pointer-events-none absolute inset-3 rounded-2xl border border-or/50" />
                <p className={`book-text leading-relaxed ${SIZES[size]}`}>{pageText(page, decisions)}</p>
                {page.choice && (
                  <div className="mt-6 rounded-2xl bg-nuit p-5 text-creme">
                    <p className="font-display text-lg text-or">✦ {t.choose}</p>
                    <p className="mt-1 text-creme/85">{page.choice.prompt}</p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {page.choice.options.map((o) => (
                        <button key={o.id} type="button" data-choice-option onClick={() => choose(page.choice!.key, o.id)} data-active={decisions[page.choice!.key] === o.id}
                          className="choice-tile min-h-16 text-base">
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {page.ending && <p className="mt-6 text-center font-display text-3xl italic text-violet">— {t.theEnd} —</p>}
                <p className="mt-auto pt-6 text-center text-xs font-bold tracking-widest text-nuit/40">{pageNumber}</p>
              </div>
            </>
          )}

          {item.kind === "magic" && (
            <div className="bg-creme p-6 text-nuit sm:p-10 md:col-span-2">
              <p className="text-xs font-bold uppercase tracking-[.3em] text-turquoise-dark">✦ {t.behindMagic}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{t.behindMagic}</h2>
              <div className="mt-5 rounded-2xl bg-violet/10 p-4 text-sm"><span className="font-bold text-violet">{t.invented} · </span>{content.fictionNote}</div>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {content.behindMagic.map((b) => (
                  <article key={b.slug} className="rounded-2xl border border-nuit/10 bg-white/60 p-5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-turquoise-dark">{t.real}</p>
                    <h3 className="mt-1 font-display text-xl font-semibold">{b.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-nuit/80">{b.body}</p>
                    <p className="mt-3 text-xs font-bold text-nuit/60">{t.sources}</p>
                    <ul className="mt-1 space-y-0.5 text-xs text-nuit/60">
                      {b.sources.map((s) => (
                        <li key={s.label}>
                          {s.url ? <a href={s.url} target="_blank" rel="noreferrer noopener" className="underline hover:text-violet">{s.label}</a> : s.label}
                          {s.publisher ? ` — ${s.publisher}` : ""}
                        </li>
                      ))}
                    </ul>
                    <p className={`mt-3 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${b.reviewStatus === "validated" ? "bg-turquoise/20 text-turquoise-dark" : "bg-or/30 text-nuit/70"}`}>
                      {b.reviewStatus === "validated" ? `✓ ${t.validated}` : t.toVerify}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {item.kind === "end" && (
            <>
              <Scene scene="dawn-home" story={props.storySlug} hero={props.hero} companion={props.companion} className="aspect-[8/5] h-full w-full md:aspect-auto" />
              <div className="flex flex-col items-center justify-center gap-4 bg-creme p-10 text-center text-nuit">
                <p className="font-display text-5xl italic text-violet">{t.theEnd}</p>
                <p className="font-display text-xl">{content.title}</p>
                <button type="button" onClick={restart} className="btn-violet mt-4">↺ {t.restart}</button>
                {bookId && <Link href={`/lire/${bookId}/imprimer`} className="btn-ghost border-nuit/30 text-nuit hover:text-violet">⇩ {t.exportPdf}</Link>}
                {props.sample && <Link href={props.sample.ctaHref} className="btn-gold">{props.sample.ctaLabel}</Link>}
              </div>
            </>
          )}
        </div>

        {/* Navigation */}
        <div className="no-print mt-5 flex items-center justify-between gap-4">
          <button type="button" onClick={() => go(-1)} disabled={index === 0} className="btn-ghost px-5" aria-label={t.prevPage} data-nav="prev">← <span className="hidden sm:inline">{t.page}</span></button>
          <div className="flex flex-1 items-center justify-center gap-1.5" aria-hidden="true">
            {items.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-or" : "w-1.5 bg-creme/25"}`} />)}
            {!reachedEnd && <span className="h-1.5 w-1.5 rounded-full border border-creme/30" />}
          </div>
          <button type="button" onClick={() => go(1)} disabled={index >= items.length - 1 || awaitingChoice} className="btn-gold px-5" aria-label={t.nextPage} data-nav="next">
            <span className="hidden sm:inline">{t.page}</span> →
          </button>
        </div>
        {!props.narration && <p className="no-print mt-3 text-center text-[11px] text-creme/40">♪ {t.browserVoice}</p>}
      </div>

      {illusOpen && bookId && <IllustrationsPanel bookId={bookId} labels={t.illus} onClose={() => setIllusOpen(false)} />}
      {reportOpen && bookId && <ReportDialog bookId={bookId} pageId={item.kind === "page" ? item.id : item.kind} labels={t} onClose={() => setReportOpen(false)} />}
    </div>
  );
}

function ReportDialog({ bookId, pageId, labels: t, onClose }: { bookId: string; pageId: string; labels: Labels; onClose: () => void }) {
  const router = useRouter();
  const [reason, setReason] = useState<keyof Labels["reportReasons"]>("inappropriate");
  const [details, setDetails] = useState("");
  const [sent, setSent] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/reports", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ bookId, pageId, reason, details }) });
    if (!res.ok) return;
    setSent(true);
    // L'illustration signalée est masquée côté serveur : on recharge pour ne plus l'afficher.
    if (((await res.json()) as { imageHidden?: boolean }).imageHidden) router.refresh();
  }
  return (
    <div role="dialog" aria-modal="true" aria-label={t.reportTitle} className="fixed inset-0 z-50 grid place-items-center bg-nuit/80 p-4 backdrop-blur">
      <form onSubmit={submit} className="card w-full max-w-md p-6">
        <h2 className="font-display text-2xl">{t.reportTitle}</h2>
        {sent ? (
          <p className="mt-4 text-turquoise-light">{t.reportSent}</p>
        ) : (
          <>
            <div className="mt-4 grid gap-2">
              {(Object.keys(t.reportReasons) as (keyof Labels["reportReasons"])[]).map((r) => (
                <label key={r} className="flex items-center gap-3 rounded-xl bg-nuit-900/50 px-3 py-2">
                  <input type="radio" name="reason" checked={reason === r} onChange={() => setReason(r)} className="accent-or" />
                  {t.reportReasons[r]}
                </label>
              ))}
            </div>
            <label className="label mt-4" htmlFor="details">{t.reportDetails}</label>
            <textarea id="details" maxLength={500} className="input min-h-24" value={details} onChange={(e) => setDetails(e.target.value)} />
          </>
        )}
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn-ghost">✕</button>
          {!sent && <button className="btn-gold">{t.report}</button>}
        </div>
      </form>
    </div>
  );
}
