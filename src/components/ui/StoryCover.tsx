import type { HeroAppearance, SceneKey, StoryDefinition } from "@/lib/content/types";
import { Scene } from "@/components/art/Scene";

export const SAMPLE_HERO: HeroAppearance = { skin: "#8D5A3B", hair: "puffs", hairColor: "#1B1210", outfit: "karabela", outfitColor: "#6950B5", accessory: "strawhat" };

/** Couverture : décor de l'aventure, cadre doré, titre en typographie de livre. */
export function StoryCover({
  title, subtitle, scene, theme, hero = SAMPLE_HERO, companion = "zanzi", size = "md", badge,
}: {
  title: string; subtitle?: string; scene: SceneKey; theme: StoryDefinition["theme"]; hero?: HeroAppearance; companion?: string;
  size?: "sm" | "md" | "lg"; badge?: string;
}) {
  const titleSize = size === "lg" ? "text-3xl sm:text-5xl" : size === "md" ? "text-2xl" : "text-lg";
  return (
    <div className="group relative aspect-[4/5] overflow-hidden rounded-[1.6rem] shadow-[0_30px_60px_-25px_rgba(0,0,0,.9)] ring-1 ring-or/30"
      style={{ background: `linear-gradient(160deg, ${theme.from}, ${theme.via} 55%, ${theme.to})` }}>
      <Scene scene={scene} hero={hero} companion={companion} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-[1.04]" />
      <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${theme.from}EE 0%, ${theme.from}55 30%, transparent 55%, ${theme.from}AA 100%)` }} />
      <div className="pointer-events-none absolute inset-2.5 rounded-[1.25rem] border border-or/40" />
      <div className="absolute inset-x-0 top-0 p-5 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[.35em]" style={{ color: theme.accent }}>RÈVORA</p>
        <h3 className={`mt-2 font-display font-semibold leading-tight ${titleSize}`} style={{ color: theme.ink, textShadow: "0 2px 18px rgba(0,0,0,.6)" }}>{title}</h3>
        {subtitle && <p className="mt-1 font-display italic text-sm" style={{ color: theme.accent }}>{subtitle}</p>}
      </div>
      {badge && <span className="absolute bottom-4 left-4 rounded-full bg-nuit/80 px-3 py-1 text-[11px] font-bold text-or ring-1 ring-or/40">{badge}</span>}
    </div>
  );
}
