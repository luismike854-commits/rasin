"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { HeroAvatar } from "@/components/art/HeroFigure";
import { StoryCover } from "@/components/ui/StoryCover";
import { PAINTED_OBJECTS } from "@/lib/content/art";
import { LENGTHS, MAGIC_OBJECTS, PLACES, POWERS } from "@/lib/content/options";
import type { AgeBand, BookLength, HeroAppearance, SceneKey, StoryDefinition } from "@/lib/content/types";
import { LOCALES, LOCALE_META, tr, type Locale } from "@/lib/i18n/locales";
import type { Dict } from "@/lib/i18n/dictionaries/fr";
import { Scene } from "@/components/art/Scene";

export type WizardHero = { id: string; name: string; age: number; appearance: HeroAppearance; companion: string; ageBand: AgeBand };
export type WizardStory = {
  slug: string; collection: string; title: string; tagline: string; ageBands: AgeBand[]; theme: StoryDefinition["theme"]; coverScene: SceneKey;
  missions: { id: string; label: string; goal: string }[];
};
export type WizardCollection = { slug: string; name: string; title: string; color: string };

const AI_SURCHARGE = 1;

function pick<T>(list: T[]): T { return list[Math.floor(Math.random() * list.length)]; }

export function CreateWizard(props: {
  t: Dict; locale: Locale; heroes: WizardHero[]; stories: WizardStory[]; collections: WizardCollection[];
  balance: number; freeAvailable: boolean; aiAvailable: boolean; initialHero?: string; initialStory?: string;
}) {
  const { t, locale, heroes, stories, collections } = props;
  const [heroId, setHeroId] = useState(props.initialHero && heroes.some((h) => h.id === props.initialHero) ? props.initialHero : heroes[0]?.id);
  const hero = heroes.find((h) => h.id === heroId);
  const [slug, setSlug] = useState(props.initialStory && stories.some((s) => s.slug === props.initialStory) ? props.initialStory : undefined);
  const story = stories.find((s) => s.slug === slug);
  const [collection, setCollection] = useState<string>("all");
  const [step, setStep] = useState(hero ? (story ? 2 : 1) : 0);
  const [missionId, setMissionId] = useState<string>();
  const [powerId, setPowerId] = useState<string>();
  const [objectId, setObjectId] = useState<string>();
  const [placeId, setPlaceId] = useState<string>();
  const [length, setLength] = useState<BookLength>(hero?.ageBand === "3-5" ? "short" : hero?.ageBand === "9-12" ? "long" : "medium");
  const [bookLocale, setBookLocale] = useState<Locale>(locale);
  const [mode, setMode] = useState<"demo" | "ai">("demo");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [requested, setRequested] = useState(false);

  const cost = useMemo(() => {
    const surcharge = mode === "ai" ? AI_SURCHARGE : 0;
    if (props.freeAvailable && length !== "long") return { cost: surcharge, free: true };
    return { cost: (LENGTHS.find((l) => l.id === length)?.credits ?? 2) + surcharge, free: false };
  }, [length, mode, props.freeAvailable]);
  const enough = props.balance >= cost.cost;
  const adventureDone = Boolean(missionId && powerId && objectId && placeId);
  const shownStories = stories.filter((s) => collection === "all" || s.collection === collection);

  function chooseStory(s: string) {
    setSlug(s);
    setMissionId(undefined);
    setStep(2);
  }

  function spark() {
    if (!story) return;
    setMissionId(pick(story.missions).id);
    setPowerId(pick(POWERS).id);
    setObjectId(pick(MAGIC_OBJECTS).id);
    setPlaceId(pick(PLACES).id);
  }

  async function generate() {
    if (!hero || !story || !adventureDone) return;
    setBusy(true);
    setError(null);
    const res = await fetch("/api/books", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ heroId: hero.id, storySlug: story.slug, locale: bookLocale, length, mode, selections: { missionId, powerId, objectId, placeId } }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setBusy(false);
      return setError(res.status === 402 ? t.create.notEnough : data.message ?? t.common.error);
    }
    if (data.warning) sessionStorage.setItem(`revora_warning_${data.id}`, data.warning);
    window.location.href = `/lire/${data.id}`;
  }

  async function askParent() {
    const res = await fetch("/api/parent/requests", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind: "credit_pack", itemCode: "pack-10" }) });
    if (res.ok) setRequested(true);
  }

  const canGo = [Boolean(hero), Boolean(story), adventureDone, true];

  return (
    <div>
      <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Étapes">
        {t.create.steps.map((s, i) => (
          <li key={s}>
            <button type="button" disabled={i > 0 && !canGo.slice(0, i).every(Boolean)} onClick={() => setStep(i)}
              className={`w-full rounded-xl border px-2 py-3 text-center text-xs font-bold uppercase tracking-wider transition sm:text-sm ${i === step ? "border-or bg-or/15 text-or" : i < step ? "border-turquoise/50 text-turquoise" : "border-creme/10 text-creme/50"}`}
              aria-current={i === step ? "step" : undefined}>
              <span className="block font-display text-lg normal-case">{i < step ? "✓" : i + 1}</span>{s}
            </button>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <section>
          <h2 className="font-display text-2xl">{t.create.chooseHero}</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {heroes.map((h) => (
              <button key={h.id} type="button" className="choice-tile p-4" data-active={h.id === heroId} onClick={() => { setHeroId(h.id); setLength(h.ageBand === "3-5" ? "short" : h.ageBand === "9-12" ? "long" : "medium"); setStep(1); }}>
                <HeroAvatar a={h.appearance} size={110} /><span className="font-display text-lg">{h.name}</span><span className="text-xs text-creme/60">{h.age}</span>
              </button>
            ))}
            <Link href="/heros/nouveau" className="choice-tile justify-center p-4 text-or"><span className="text-4xl">+</span>{heroes.length ? t.hero.newHero : t.create.createHeroFirst}</Link>
          </div>
        </section>
      )}

      {step === 1 && (
        <section>
          <h2 className="font-display text-2xl">{t.create.chooseStory}</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className={`chip ${collection === "all" ? "border-or text-or" : "text-creme/70"}`} onClick={() => setCollection("all")}>{t.common.all}</button>
            {collections.map((c) => (
              <button key={c.slug} type="button" className={`chip ${collection === c.slug ? "border-or text-or" : "text-creme/70"}`} onClick={() => setCollection(c.slug)}>
                <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />{c.name}
              </button>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-3">
            {shownStories.map((s) => (
              <button key={s.slug} type="button" onClick={() => chooseStory(s.slug)} className={`rounded-[1.7rem] text-left transition hover:-translate-y-1 ${s.slug === slug ? "ring-4 ring-or" : ""}`}>
                <StoryCover slug={s.slug} title={s.title} subtitle={s.tagline} scene={s.coverScene} theme={s.theme} hero={hero?.appearance} companion={hero?.companion} size="sm"
                  badge={hero && !s.ageBands.includes(hero.ageBand) ? `${t.common.ages} ${s.ageBands.join(", ")}` : undefined} />
              </button>
            ))}
          </div>
          {shownStories.length === 0 && <p className="mt-6 text-creme/60">{t.common.comingSoon}</p>}
        </section>
      )}

      {step === 2 && story && (
        <section className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl">{story.title}</h2>
            <button type="button" className="btn-violet" onClick={spark} title={t.create.sparkHint}>✨ {t.create.spark}</button>
          </div>
          <p className="-mt-6 text-sm text-creme/60">{t.create.sparkHint}</p>
          <fieldset><legend className="label text-creme/80">{t.create.mission}</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {story.missions.map((m) => (
                <button key={m.id} type="button" className="choice-tile items-start p-4 text-left" data-active={missionId === m.id} onClick={() => setMissionId(m.id)}>
                  <span className="font-display text-lg text-or">{m.label}</span><span className="text-xs font-normal text-creme/70">{m.goal}</span>
                </button>
              ))}
            </div></fieldset>
          <fieldset><legend className="label text-creme/80">{t.create.power}</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {POWERS.map((p) => <button key={p.id} type="button" className="choice-tile p-4" data-active={powerId === p.id} onClick={() => setPowerId(p.id)}>{tr(p.label, locale)}</button>)}
            </div></fieldset>
          <fieldset><legend className="label text-creme/80">{t.create.object}</legend>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {MAGIC_OBJECTS.map((o) => (
                <button key={o.id} type="button" className="choice-tile p-3" data-active={objectId === o.id} onClick={() => setObjectId(o.id)}>
                  {PAINTED_OBJECTS[o.id]
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={PAINTED_OBJECTS[o.id]} alt="" aria-hidden="true" className="mx-auto h-14 w-14 object-contain" />
                    : <span className="text-3xl" aria-hidden="true">{o.glyph}</span>}<span className="text-xs">{tr(o.label, locale)}</span>
                </button>
              ))}
            </div></fieldset>
          <fieldset><legend className="label text-creme/80">{t.create.place}</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {PLACES.map((p) => (
                <button key={p.id} type="button" className="choice-tile overflow-hidden p-0" data-active={placeId === p.id} onClick={() => setPlaceId(p.id)}>
                  <Scene scene={p.scene} showHero={false} className="aspect-[8/5] w-full" />
                  <span className="px-2 pb-3 text-sm">{tr(p.name, locale)}</span>
                </button>
              ))}
            </div></fieldset>
          <div className="flex justify-end"><button type="button" className="btn-gold" disabled={!adventureDone} onClick={() => setStep(3)}>{t.common.next} →</button></div>
        </section>
      )}

      {step === 3 && story && hero && (
        <section className="grid gap-8 lg:grid-cols-[minmax(0,340px)_1fr]">
          <StoryCover slug={story.slug} title={story.title} subtitle={story.tagline} scene={story.coverScene} theme={story.theme} hero={hero.appearance} companion={hero.companion} />
          <div className="space-y-6">
            <fieldset><legend className="label text-creme/80">{t.create.length}</legend>
              <div className="grid grid-cols-3 gap-3">
                {LENGTHS.map((l) => (
                  <button key={l.id} type="button" className="choice-tile p-4" data-active={length === l.id} onClick={() => setLength(l.id)}>
                    <span className="font-display text-lg">{tr(l.label, locale)}</span>
                    <span className="text-xs font-normal text-creme/70">{l.pages} {t.common.pages} · {l.credits} {t.nav.credits}</span>
                  </button>
                ))}
              </div></fieldset>
            <fieldset><legend className="label text-creme/80">{t.create.language}</legend>
              <div className="flex flex-wrap gap-2">
                {LOCALES.map((l) => <button key={l} type="button" className="choice-tile px-4 py-2" data-active={bookLocale === l} onClick={() => setBookLocale(l)}>{LOCALE_META[l].label}</button>)}
              </div></fieldset>
            <fieldset><legend className="label text-creme/80">{t.create.engine}</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                <button type="button" className="choice-tile items-start p-4 text-left" data-active={mode === "demo"} onClick={() => setMode("demo")}>
                  <span className="text-or">{t.create.engineDemo}</span><span className="text-xs font-normal text-creme/70">{t.create.engineDemoNote}</span>
                </button>
                <button type="button" className="choice-tile items-start p-4 text-left disabled:cursor-not-allowed disabled:opacity-50" data-active={mode === "ai"} disabled={!props.aiAvailable} onClick={() => setMode("ai")}>
                  <span className="text-or">{t.create.engineAi}</span>
                  <span className="text-xs font-normal text-creme/70">{props.aiAvailable ? t.create.engineAiNote : t.create.engineAiOff}</span>
                </button>
              </div></fieldset>

            <div className="card-paper p-5">
              <h3 className="font-display text-xl">{t.create.summary}</h3>
              <ul className="mt-2 space-y-1 text-sm">
                <li>✦ {hero.name} · {story.missions.find((m) => m.id === missionId)?.label}</li>
                <li>✦ {tr(POWERS.find((p) => p.id === powerId)!.label, locale)} · {tr(MAGIC_OBJECTS.find((o) => o.id === objectId)!.label, locale)} · {tr(PLACES.find((p) => p.id === placeId)!.name, locale)}</li>
              </ul>
              <p className="mt-4 text-lg">
                {t.create.cost} : <strong>{cost.cost} {t.nav.credits}</strong>
                {cost.free && <span className="ml-2 rounded-full bg-turquoise px-2 py-0.5 text-xs font-bold text-white">{t.create.firstFree}</span>}
              </p>
              <p className="text-sm text-nuit/70">{t.create.balance} : {props.balance} {t.nav.credits}</p>
              {error && <p role="alert" className="mt-3 rounded-lg bg-red-100 px-3 py-2 text-sm text-red-800">{error}</p>}
              <div className="mt-4 flex flex-wrap gap-3">
                <button type="button" className="btn-violet px-6 py-3 text-lg" disabled={busy || !enough} onClick={generate}>
                  {busy ? `✨ ${t.create.generating}` : `✦ ${t.create.generate}`}
                </button>
                {!enough && (requested
                  ? <span className="self-center text-sm font-semibold text-turquoise">{t.create.requestSent}</span>
                  : <button type="button" className="btn-ghost border-nuit/30 text-nuit" onClick={askParent}>{t.create.askParent}</button>)}
              </div>
              {!enough && <p className="mt-2 text-sm text-red-700">{t.create.notEnough}</p>}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
