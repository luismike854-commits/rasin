import type { HeroAppearance } from "./types";

/**
 * Héros d'exemple des extraits, des couvertures et de l'accueil (aucun enfant réel).
 * Garçons et filles alternent d'une aventure à l'autre.
 */
export type SampleHero = { name: string; appearance: HeroAppearance };

export const SAMPLE_GIRL: SampleHero = {
  name: "Naïka",
  appearance: { skin: "#8D5A3B", hair: "puffs", hairColor: "#1B1210", outfit: "dress", outfitColor: "#4A9B98", accessory: "none" },
};

/** Le garçon en salopette des couvertures peintes. */
export const SAMPLE_BOY: SampleHero = {
  name: "Makenson",
  appearance: { skin: "#6B4128", hair: "coils", hairColor: "#1B1210", outfit: "overalls", outfitColor: "#4A9B98", accessory: "none", figure: "boy" },
};

const BOY_STORIES = new Set([
  "le-tap-tap-des-etoiles",
  "le-secret-de-la-citadelle",
  "la-grande-course-des-cerfs-volants",
  "les-gardiens-du-recif",
]);

export function sampleHeroFor(slug?: string): SampleHero {
  return slug && BOY_STORIES.has(slug) ? SAMPLE_BOY : SAMPLE_GIRL;
}
