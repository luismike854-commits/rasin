import { z } from "zod";
import { ALL_HAIR_IDS, COMPANIONS, OUTFITS, fitHair, ACCESSORIES, PERSONALITIES, TALENTS, MAKEUPS, canWearMakeup } from "@/lib/content/options";
import type { HeroAppearance, HeroInput, ReferenceSheet } from "@/lib/content/types";

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/);

export const heroInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1)
    .max(24)
    // prénom ou surnom : lettres, espaces, tirets, apostrophes uniquement (pas d'e-mail, de numéro…)
    .regex(/^[\p{L}][\p{L}' -]*$/u, "Prénom invalide"),
  age: z.number().int().min(2).max(14),
  appearance: z.object({
    skin: hex,
    hair: z.enum(ALL_HAIR_IDS as [HeroAppearance["hair"], ...HeroAppearance["hair"][]]),
    hairColor: hex,
    outfit: z.enum(OUTFITS.map((o) => o.id) as [HeroAppearance["outfit"], ...HeroAppearance["outfit"][]]),
    outfitColor: hex,
    accessory: z.enum(ACCESSORIES.map((a) => a.id) as [HeroAppearance["accessory"], ...HeroAppearance["accessory"][]]),
    figure: z.enum(["boy"]).optional(),
    build: z.enum(["slim", "medium", "round"]).optional(),
    makeup: z.enum(MAKEUPS.map((m) => m.id) as [NonNullable<HeroAppearance["makeup"]>, ...NonNullable<HeroAppearance["makeup"]>[]]).optional(),
  }).transform((a) => ({ ...a, hair: fitHair(a), makeup: canWearMakeup(a) ? a.makeup : undefined })),
  personality: z.enum(PERSONALITIES.map((p) => p.id) as [string, ...string[]]),
  talents: z.array(z.enum(TALENTS.map((t) => t.id) as [string, ...string[]])).min(1).max(3),
  companion: z.enum(COMPANIONS.map((c) => c.id) as [string, ...string[]]),
});

const MAKEUP_EN: Record<NonNullable<HeroAppearance["makeup"]>, string> = {
  none: "", blush: "soft rosy cheeks", glitter: "a few gold glitter dots on the cheeks",
  stars: "small painted carnival stars on one cheek", flower: "a small painted hibiscus flower on one cheek",
};

const HAIR_EN: Record<HeroAppearance["hair"], string> = {
  afro: "a round afro", puffs: "two afro puffs", braids: "long braids with gold beads", coils: "short coily hair",
  locs: "shoulder-length locs", bantu: "bantu knots", headwrap: "a colorful madras headwrap (mouchwa)",
  crop: "very short cropped hair",
  afroShort: "short rounded afro",
  taper: "curly top with a taper fade",
  cornrows: "cornrows",
  locsShort: "short locs",
  twists: "two-strand twists",
  sponge: "sponge twists",
  afroBig: "big curly afro",
};
const OUTFIT_EN: Record<HeroAppearance["outfit"], string> = {
  karabela: "a karabela outfit with lace trim", overalls: "inventor overalls with pockets", tunic: "an embroidered tunic",
  explorer: "an explorer jacket", dress: "a ruffled dress", shirt: "a flower-print shirt",
};
const ACC_EN: Record<HeroAppearance["accessory"], string> = {
  none: "", glasses: "round glasses", strawhat: "a woven straw hat", headband: "a headband", scarf: "a scarf with stars", backpack: "a small adventure backpack",
};

/**
 * Description visuelle du héros, en anglais, pour les services d'illustration.
 * Elle ne contient jamais le prénom : seules l'apparence choisie, l'âge et le compagnon sont transmis.
 */
export function heroVisualPrompt(input: Pick<HeroInput, "age" | "appearance" | "companion">): string {
  const a = input.appearance;
  const companion = COMPANIONS.find((c) => c.id === input.companion);
  const parts = [
    `The hero: a ${input.age}-year-old Afro-Caribbean Haitian ${a.figure === "boy" ? "boy" : "child"}`,
    `skin tone ${a.skin}`,
    a.figure === "boy" ? `${HAIR_EN[a.hair]}, black hair` : `${HAIR_EN[a.hair]} (hair color ${a.hairColor})`,
    `wearing ${a.figure === "boy" && a.outfit === "dress" ? "shorts and an embroidered vest" : OUTFIT_EN[a.outfit]} in ${a.outfitColor}`,
    ACC_EN[a.accessory] && `with ${ACC_EN[a.accessory]}`,
    a.build && a.build !== "medium" && `${a.build === "slim" ? "slim" : "round, sturdy"} build`,
    canWearMakeup(a) && a.makeup && a.makeup !== "none" && `with ${MAKEUP_EN[a.makeup]} (playful children's face paint)`,
    companion && `always accompanied by ${companion.name}, ${companion.kind.en}`,
  ].filter(Boolean);
  return `${parts.join(", ")}. Warm, detailed children's book illustration, consistent character design, no text.`;
}

/** Construit la fiche de référence visuelle d'un héros (stockée et réutilisée pour chaque illustration). */
export function buildReferenceSheet(input: HeroInput): ReferenceSheet {
  return {
    version: 2,
    name: input.name,
    appearance: input.appearance,
    companion: input.companion,
    promptEn: heroVisualPrompt(input),
  };
}
