"use client";

import { useMemo, useState } from "react";
import { SAMPLE_BOY, SAMPLE_GIRL } from "@/lib/content/samples";

/** Le garçon peint porte un short et un gilet à la place de la robe à volants. */
const BOY_DRESS_LABEL = L("Short et gilet", "Shorts and vest", "Bout pantalon ak jile");
import { HeroAvatar, HeroFace } from "@/components/art/HeroFigure";
import { PAINTED_ACCESSORIES } from "@/lib/content/art";
import { CompanionAvatar } from "@/components/art/CompanionFigure";
import {
  ACCESSORIES, BOY_HAIR, BUILDS, COMPANIONS, MAKEUPS, canWearMakeup, HAIR_COLORS, HAIR_STYLES, OUTFIT_COLORS, OUTFITS, PERSONALITIES, SKIN_TONES, TALENTS,
} from "@/lib/content/options";
import type { HeroInput } from "@/lib/content/types";
import { buildReferenceSheet } from "@/lib/engine/hero";
import { L, tr, type Locale } from "@/lib/i18n/locales";
import type { Dict } from "@/lib/i18n/dictionaries/fr";

export const DEFAULT_HERO: HeroInput = {
  name: "", age: 7,
  appearance: { skin: "#8D5A3B", hair: "puffs", hairColor: "#1B1210", outfit: "karabela", outfitColor: "#6950B5", accessory: "none" },
  personality: "curious", talents: ["drawing"], companion: "zanzi",
};

type Child = { id: string; nickname: string };

function Swatches({ colors, value, onChange, label }: { colors: string[]; value: string; onChange: (c: string) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {colors.map((c) => (
        <button key={c} type="button" role="radio" aria-checked={value === c} aria-label={c} onClick={() => onChange(c)}
          className={`h-9 w-9 rounded-full border-2 transition ${value === c ? "scale-110 border-or ring-2 ring-or/40" : "border-white/20"}`} style={{ background: c }} />
      ))}
    </div>
  );
}

export function HeroCreator({ t, locale, initial, heroId, childrenProfiles }: {
  t: Dict; locale: Locale; initial?: HeroInput & { childId?: string | null }; heroId?: string; childrenProfiles: Child[];
}) {
  const [hero, setHero] = useState<HeroInput>(initial ?? DEFAULT_HERO);
  const [childId, setChildId] = useState<string | null>(initial?.childId ?? childrenProfiles[0]?.id ?? null);
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sheet = useMemo(() => buildReferenceSheet({ ...hero, name: hero.name || "…" }), [hero]);
  const a = hero.appearance;
  const setA = (patch: Partial<HeroInput["appearance"]>) => setHero((h) => ({ ...h, appearance: { ...h.appearance, ...patch } }));
  const steps = [t.hero.stepLook, t.hero.stepSoul, t.hero.stepFriend];

  function toggleTalent(id: string) {
    setHero((h) => {
      const has = h.talents.includes(id);
      if (has) return h.talents.length > 1 ? { ...h, talents: h.talents.filter((x) => x !== id) } : h;
      return h.talents.length < 3 ? { ...h, talents: [...h.talents, id] } : h;
    });
  }

  async function save() {
    setBusy(true);
    setError(null);
    const res = await fetch(heroId ? `/api/heroes/${heroId}` : "/api/heroes", {
      method: heroId ? "PUT" : "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...hero, childId }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setError(data.message ?? t.common.error);
    window.location.href = `/creer?hero=${data.id}`;
  }

  const nameValid = /^[\p{L}][\p{L}' -]*$/u.test(hero.name.trim()) && hero.name.trim().length <= 24;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,380px)_1fr]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card relative overflow-hidden p-6 text-center">
          <div className="absolute inset-0 bg-gradient-to-b from-violet/30 to-transparent" aria-hidden="true" />
          <div className="relative flex items-end justify-center gap-2">
            <HeroAvatar a={a} size={220} />
            <div className="mb-6 animate-float"><CompanionAvatar id={hero.companion} size={72} /></div>
          </div>
          <p className="relative mt-2 font-display text-2xl text-or">{hero.name || "…"}</p>
          <p className="relative text-sm text-creme/70">{hero.age} · {tr(PERSONALITIES.find((p) => p.id === hero.personality)!.label, locale)}</p>
          <div className="relative mt-3 flex items-center justify-center gap-2 text-xs text-creme/60" data-drawn-preview>
            <HeroAvatar a={a} size={34} drawn /><span>{t.hero.drawnPreview}</span>
          </div>
        </div>
        <details className="card mt-4 p-4 text-sm">
          <summary className="cursor-pointer font-semibold text-or">{t.hero.sheet}</summary>
          <p className="mt-2 text-creme/70">{t.hero.sheetNote}</p>
          <code className="mt-3 block whitespace-pre-wrap rounded-lg bg-black/30 p-3 text-xs text-creme/80">{sheet.promptEn}</code>
        </details>
      </aside>

      <div>
        <ol className="mb-6 flex gap-2" aria-label="Étapes">
          {steps.map((s, i) => (
            <li key={s}><button type="button" onClick={() => setStep(i)} className={`chip ${i === step ? "border-or bg-or/15 text-or" : "text-creme/70"}`} aria-current={i === step ? "step" : undefined}>{i + 1}. {s}</button></li>
          ))}
        </ol>

        {step === 0 && (
          <div className="card space-y-6 p-6">
            <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
              <label className="block"><span className="label text-creme/80">{t.hero.name}</span>
                <input className="input" value={hero.name} maxLength={24} autoComplete="off" onChange={(e) => setHero({ ...hero, name: e.target.value })} aria-invalid={!!hero.name && !nameValid} /></label>
              <label className="block"><span className="label text-creme/80">{t.hero.age}</span>
                <select className="input" value={hero.age} onChange={(e) => setHero({ ...hero, age: Number(e.target.value) })}>
                  {Array.from({ length: 13 }, (_, i) => i + 2).map((n) => <option key={n} value={n}>{n}</option>)}
                </select></label>
            </div>
            <p className="text-xs text-creme/60">🔒 {t.hero.privacy}</p>
            <div><span className="label text-creme/80">{t.hero.startLook}</span>
              <div className="grid grid-cols-2 gap-2 sm:max-w-sm">
                {([["boy", SAMPLE_BOY, t.hero.lookBoy], ["girl", SAMPLE_GIRL, t.hero.lookGirl]] as const).map(([id, sample, label]) => (
                  <button key={id} type="button" className="choice-tile p-2" data-start-look={id}
                    data-active={(a.figure ?? null) === (sample.appearance.figure ?? null)}
                    onClick={() => setA({ hair: sample.appearance.hair, ...(sample.appearance.figure === "boy" ? BOY_HAIR : {}), outfit: sample.appearance.outfit, accessory: "none", figure: sample.appearance.figure, makeup: canWearMakeup(sample.appearance) ? a.makeup : "none" })}>
                    <HeroAvatar a={{ ...a, hair: sample.appearance.hair, outfit: sample.appearance.outfit, accessory: "none", figure: sample.appearance.figure }} size={70} /><span className="text-xs">{label}</span>
                  </button>
                ))}
              </div>
              <p className="mt-1 text-xs text-creme/60">{t.hero.startLookHint}</p></div>
            <div><span className="label text-creme/80">{t.hero.skin}</span><Swatches colors={SKIN_TONES} value={a.skin} onChange={(skin) => setA({ skin })} label={t.hero.skin} /></div>
            <div><span className="label text-creme/80">{t.hero.build}</span>
              <div className="grid grid-cols-3 gap-2">
                {BUILDS.map((b) => (
                  <button key={b.id} type="button" className="choice-tile p-2" data-build={b.id} data-active={(a.build ?? "medium") === b.id} onClick={() => setA({ build: b.id })}>
                    <HeroAvatar a={{ ...a, build: b.id, accessory: "none" }} size={70} /><span className="text-xs">{tr(b.label, locale)}</span>
                  </button>
                ))}
              </div></div>
            {a.figure === "boy" ? <div><span className="label text-creme/80">{t.hero.hair}</span>
              <div className="flex items-center gap-3" data-boy-hair>
                <HeroFace a={a} size={84} className="shrink-0 rounded-full bg-nuit/40" />
                <p className="text-sm text-creme/80">{t.hero.boyHairHint}</p>
              </div></div> : <>
            <div><span className="label text-creme/80">{t.hero.hair}</span>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {HAIR_STYLES.map((h) => (
                  <button key={h.id} type="button" className="choice-tile p-2" data-active={a.hair === h.id} onClick={() => setA({ hair: h.id })}>
                    <HeroFace a={{ ...a, hair: h.id }} size={84} className="mx-auto rounded-full bg-nuit/40" /><span className="text-xs">{tr(h.label, locale)}</span>
                  </button>
                ))}
              </div>
              </div>
            <div><span className="label text-creme/80">{t.hero.hairColor}</span><Swatches colors={HAIR_COLORS} value={a.hairColor} onChange={(hairColor) => setA({ hairColor })} label={t.hero.hairColor} /></div></>}
            <div><span className="label text-creme/80">{t.hero.outfit}</span>
              <div className="grid grid-cols-3 gap-2">
                {OUTFITS.map((o) => (
                  <button key={o.id} type="button" className="choice-tile p-2" data-active={a.outfit === o.id} onClick={() => setA({ outfit: o.id })}>
                    <HeroAvatar a={{ ...a, outfit: o.id }} size={70} /><span className="text-xs">{tr(a.figure === "boy" && o.id === "dress" ? BOY_DRESS_LABEL : o.label, locale)}</span>
                  </button>
                ))}
              </div></div>
            <div><span className="label text-creme/80">{t.hero.outfitColor}</span><Swatches colors={OUTFIT_COLORS} value={a.outfitColor} onChange={(outfitColor) => setA({ outfitColor })} label={t.hero.outfitColor} />
              <p className="mt-1 text-xs text-creme/60">{t.hero.colorsHint}</p></div>
            <div><span className="label text-creme/80">{t.hero.accessory}</span>
              <div className="flex flex-wrap gap-2">
                {ACCESSORIES.map((x) => <button key={x.id} type="button" className="choice-tile px-3 py-2 text-sm" data-active={a.accessory === x.id} onClick={() => setA({ accessory: x.id })}>{tr(x.label, locale)}</button>)}
              </div>
              {!PAINTED_ACCESSORIES.includes(a.accessory) && a.accessory !== "none" && <p className="mt-1 text-xs text-creme/60">{t.hero.accessoryHint}</p>}</div>
            {canWearMakeup(a) && <div><span className="label text-creme/80">{t.hero.makeup}</span>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {MAKEUPS.map((m) => (
                  <button key={m.id} type="button" className="choice-tile overflow-hidden p-2" data-makeup={m.id} data-active={(a.makeup ?? "none") === m.id} onClick={() => setA({ makeup: m.id })}>
                    <HeroFace a={{ ...a, makeup: m.id }} size={88} className="mx-auto rounded-full bg-nuit/40" />
                    <span className="text-xs">{tr(m.label, locale)}</span>
                  </button>
                ))}
              </div>
              <p className="mt-1 text-xs text-creme/60">{t.hero.makeupHint}</p></div>}
          </div>
        )}

        {step === 1 && (
          <div className="card space-y-6 p-6">
            <div><span className="label text-creme/80">{t.hero.personality}</span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {PERSONALITIES.map((p) => <button key={p.id} type="button" className="choice-tile px-3 py-3" data-active={hero.personality === p.id} onClick={() => setHero({ ...hero, personality: p.id })}>{tr(p.label, locale)}</button>)}
              </div></div>
            <div><span className="label text-creme/80">{t.hero.talents}</span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {TALENTS.map((x) => <button key={x.id} type="button" className="choice-tile px-3 py-3" aria-pressed={hero.talents.includes(x.id)} data-active={hero.talents.includes(x.id)} onClick={() => toggleTalent(x.id)}>{tr(x.label, locale)}</button>)}
              </div></div>
            {childrenProfiles.length > 0 && (
              <label className="block"><span className="label text-creme/80">{t.hero.child}</span>
                <select className="input" value={childId ?? ""} onChange={(e) => setChildId(e.target.value || null)}>
                  <option value="">{t.hero.noChild}</option>
                  {childrenProfiles.map((c) => <option key={c.id} value={c.id}>{c.nickname}</option>)}
                </select></label>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="card p-6">
            <span className="label text-creme/80">{t.hero.companion}</span>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {COMPANIONS.map((c) => (
                <button key={c.id} type="button" className="choice-tile flex-col p-4" data-active={hero.companion === c.id} onClick={() => setHero({ ...hero, companion: c.id })}>
                  <CompanionAvatar id={c.id} size={64} />
                  <span className="mt-2 font-semibold">{c.name}</span>
                  <span className="text-xs text-creme/70">{tr(c.kind, locale)}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {error && <p role="alert" className="mt-4 rounded-lg bg-red-500/20 px-4 py-2 text-sm text-red-100">{error}</p>}
        <div className="mt-6 flex flex-wrap justify-between gap-3">
          <button type="button" className="btn-ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>← {t.common.previous}</button>
          {step < 2
            ? <button type="button" className="btn-violet" onClick={() => setStep(step + 1)}>{t.common.next} →</button>
            : <button type="button" className="btn-gold" disabled={busy || !nameValid} onClick={save}>{busy ? "…" : `✦ ${t.hero.save}`}</button>}
        </div>
        {!nameValid && step === 2 && <p className="mt-2 text-right text-xs text-or">{t.hero.name} ?</p>}
      </div>
    </div>
  );
}
