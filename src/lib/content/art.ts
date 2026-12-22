import type { HeroAppearance, SceneKey } from "./types";
import { BOY_ACCESSORY_OFFSETS } from "./boy-offsets";
import { fitHair } from "./options";

/**
 * Illustrations peintes (phase 1 du cahier des charges des illustrations).
 * Fichiers dans public/art/ ; provenance et état de validation : docs/ART.md.
 *
 * Toute scène, tout compagnon ou objet absent d'ici garde son illustration vectorielle :
 * on peut ajouter les peintures au fur et à mesure, sans rien casser.
 */

/** Zone en coordonnées normalisées (0 à 1, origine en haut à gauche) sur un décor 8:5. */
export type Box = { x: number; y: number; width: number; height: number };

export type PaintedScene = {
  src: string;
  /** Lumière dominante du décor (nuit ou jour). */
  mood: "night" | "day";
  /** Zones provisoires du héros et du compagnon (fichiers de placement livrés avec les décors). */
  hero: Box;
  companion: Box;
  /** Zones pour une couverture (recadrage portrait 4:5 au centre du décor). */
  cover?: { hero: Box; companion: Box };
  /** Le décor peint ne correspond qu'à ces aventures (ailleurs, l'illustration vectorielle reste). */
  onlyStories?: string[];
  /** Le décor peint ne convient pas à ces aventures. */
  exceptStories?: string[];
  /** Éléments dessinés ajoutés sur le décor peint (cerfs-volants, tourbillon) et teinte éventuelle. */
  overlay?: "kites" | "whirlwind";
};

const box = (x: number, y: number, width = 0.15, height = 0.36): Box => ({ x, y, width, height });
const comp = (x: number, y: number, width = 0.1, height = 0.17): Box => ({ x, y, width, height });

export const PAINTED_SCENES: Partial<Record<SceneKey, PaintedScene>> = {
  "taptap-street": { mood: "night", src: "/art/decors/taptap-street.webp", hero: box(0.14, 0.55), companion: comp(0.3, 0.73, 0.1, 0.17) },
  "taptap-sky": {
    mood: "night", src: "/art/decors/taptap-sky.webp", hero: box(0.15, 0.53), companion: comp(0.31, 0.71, 0.1, 0.16),
    cover: { hero: box(0.4, 0.55), companion: comp(0.55, 0.72) },
  },
  // Carrefour des nuages : propre au Tap-tap des étoiles (ailleurs, « song-sky » montre une autre scène).
  "song-sky": { mood: "night", src: "/art/decors/song-sky.webp", hero: box(0.4, 0.49), companion: comp(0.55, 0.67), onlyStories: ["le-tap-tap-des-etoiles"] },
  "milk-river": { mood: "night", src: "/art/decors/milk-river.webp", hero: box(0.17, 0.54), companion: comp(0.33, 0.73, 0.1, 0.16) },
  "cloud-market": { mood: "night", src: "/art/decors/cloud-market.webp", hero: box(0.18, 0.54), companion: comp(0.34, 0.73, 0.1, 0.16) },
  "comet-storm": { mood: "night", src: "/art/decors/comet-storm.webp", hero: box(0.14, 0.55), companion: comp(0.3, 0.73, 0.1, 0.16) },
  "dawn-home": { mood: "day", src: "/art/decors/dawn-home.webp", hero: box(0.47, 0.5), companion: comp(0.63, 0.69) },
  waterfall: { mood: "day", src: "/art/decors/waterfall.webp", hero: box(0.17, 0.57, 0.14, 0.34), companion: comp(0.32, 0.75, 0.09, 0.15) },
  "iron-market": { mood: "day", src: "/art/decors/iron-market.webp", hero: box(0.42, 0.53), companion: comp(0.58, 0.72, 0.1, 0.16) },
  // Dans « Les Oiseaux de fer », cette page montre les oiseaux posés sur un arbre de vie en métal.
  "mountain-pines": { mood: "day", src: "/art/decors/mountain-pines.webp", hero: box(0.42, 0.53), companion: comp(0.58, 0.72, 0.1, 0.16), exceptStories: ["les-oiseaux-de-fer-de-noailles"] },
  carnival: { mood: "day", src: "/art/decors/carnival.webp", hero: box(0.4, 0.61, 0.12, 0.29), companion: comp(0.53, 0.76, 0.08, 0.13) },
  island: { mood: "day", src: "/art/decors/island.webp", hero: box(0.35, 0.51), companion: comp(0.51, 0.7, 0.1, 0.16) },
  "lake-flamingos": { mood: "day", src: "/art/decors/lake-flamingos.webp", hero: box(0.22, 0.53), companion: comp(0.38, 0.72, 0.1, 0.16) },
  // Le Manguier aux mille souvenirs. Veillée : héros au premier plan, face à la famille (zone ajustée).
  "lakou-night": { mood: "night", src: "/art/decors/lakou-night.webp", hero: box(0.23, 0.59), companion: comp(0.37, 0.8, 0.09, 0.15) },
  "mango-tree": { mood: "night", src: "/art/decors/mango-tree.webp", hero: box(0.45, 0.55), companion: comp(0.61, 0.73) },
  "mango-memories": { mood: "day", src: "/art/decors/mango-memories.webp", hero: box(0.43, 0.52), companion: comp(0.59, 0.7) },
  "mango-roots": { mood: "day", src: "/art/decors/mango-roots.webp", hero: box(0.48, 0.54), companion: comp(0.64, 0.72) },
  // Le Secret de la Citadelle : interprétations artistiques, références dans docs/ART.md.
  "citadel-mountain": { mood: "day", src: "/art/decors/citadel-mountain.webp", hero: box(0.4, 0.54), companion: comp(0.56, 0.72) },
  "citadel-inside": { mood: "day", src: "/art/decors/citadel-inside.webp", hero: box(0.38, 0.54), companion: comp(0.54, 0.72) },
  "citadel-summit": { mood: "day", src: "/art/decors/citadel-summit.webp", hero: box(0.53, 0.54), companion: comp(0.69, 0.72) },
  // La Gingerbread qui poussait la nuit : maison imaginaire, inspirée des vraies Gingerbread.
  "gingerbread-night": { mood: "night", src: "/art/decors/gingerbread-night.webp", hero: box(0.45, 0.52), companion: comp(0.61, 0.7) },
  "gingerbread-growing": { mood: "night", src: "/art/decors/gingerbread-growing.webp", hero: box(0.43, 0.54), companion: comp(0.59, 0.72) },
  "gingerbread-rain": { mood: "night", src: "/art/decors/gingerbread-rain.webp", hero: box(0.43, 0.52), companion: comp(0.59, 0.7) },
  "moon-balcony": { mood: "night", src: "/art/decors/moon-balcony.webp", hero: box(0.33, 0.52), companion: comp(0.49, 0.7) },
  // Le Livre que personne n'a encore écrit : la ville future est une vision de fiction.
  "blank-book": {
    mood: "night", src: "/art/decors/blank-book.webp", hero: box(0.25, 0.52), companion: comp(0.41, 0.7),
    cover: { hero: box(0.36, 0.56), companion: comp(0.52, 0.76, 0.09, 0.15) },
  },
  "future-city": { mood: "day", src: "/art/decors/future-city.webp", hero: box(0.18, 0.55), companion: comp(0.34, 0.73) },
  // Les Oiseaux de fer de Noailles : atelier et sculptures fictifs, inspirés du fer découpé.
  "noailles-workshop": { mood: "day", src: "/art/decors/noailles-workshop.webp", hero: box(0.37, 0.52), companion: comp(0.53, 0.7) },
  "iron-birds-sky": { mood: "night", src: "/art/decors/iron-birds-sky.webp", hero: box(0.32, 0.53), companion: comp(0.48, 0.71) },
  "iron-birds-sea": { mood: "night", src: "/art/decors/iron-birds-sea.webp", hero: box(0.23, 0.54), companion: comp(0.39, 0.72) },
};

/** Décors peints propres à une aventure : ils remplacent, pour elle seule, le décor commun de la même scène. */
export const STORY_PAINTED_SCENES: Record<string, Partial<Record<SceneKey, PaintedScene>>> = {
  // « La ville qui chante » : la chanson de l'enfant réveille la rue.
  "le-livre-que-personne-n-a-encore-ecrit": {
    "song-sky": { mood: "day", src: "/art/decors/singing-city.webp", hero: box(0.43, 0.5), companion: comp(0.58, 0.7) },
  },
  // La Grande Course des cerfs-volants : les pinèdes du massif de la Selle, avec les kap dans le ciel.
  "la-grande-course-des-cerfs-volants": {
    "kite-race": { mood: "day", src: "/art/decors/mountain-pines.webp", hero: box(0.42, 0.53), companion: comp(0.58, 0.72, 0.1, 0.16), overlay: "kites" },
    whirlwind: { mood: "day", src: "/art/decors/mountain-pines.webp", hero: box(0.2, 0.53), companion: comp(0.36, 0.72, 0.1, 0.16), overlay: "whirlwind" },
  },
  // L'arbre de vie en fer découpé, sur la montagne.
  "les-oiseaux-de-fer-de-noailles": {
    "mountain-pines": { mood: "day", src: "/art/decors/iron-tree-mountain.webp", hero: box(0.36, 0.52), companion: comp(0.51, 0.72) },
  },
};

export function paintedScene(scene: SceneKey, story?: string): PaintedScene | null {
  const own = story ? STORY_PAINTED_SCENES[story]?.[scene] : undefined;
  if (own) return own;
  const p = PAINTED_SCENES[scene];
  if (!p) return null;
  if (p.onlyStories && (!story || !p.onlyStories.includes(story))) return null;
  if (story && p.exceptStories?.includes(story)) return null;
  return p;
}

/** Couvertures peintes génériques (sans héros personnalisé) : catalogue, fiches livres. */
export const PAINTED_COVERS: Record<string, string> = {
  "le-tap-tap-des-etoiles": "/art/covers/le-tap-tap-des-etoiles.webp",
  "le-manguier-aux-mille-souvenirs": "/art/covers/le-manguier-aux-mille-souvenirs.webp",
  "le-secret-de-la-citadelle": "/art/covers/le-secret-de-la-citadelle.webp",
  "la-gingerbread-qui-poussait-la-nuit": "/art/covers/la-gingerbread-qui-poussait-la-nuit.webp",
  "le-livre-que-personne-n-a-encore-ecrit": "/art/covers/le-livre-que-personne-n-a-encore-ecrit.webp",
  "les-oiseaux-de-fer-de-noailles": "/art/covers/les-oiseaux-de-fer-de-noailles.webp",
};

/** Compagnons peints : deux poses, détourées. */
export const PAINTED_COMPANIONS: Record<string, { rest: string; action: string }> = Object.fromEntries(
  ["zanzi", "bourik", "mabouya", "lanbi", "kap", "tizetwal"].map((id) => [id, { rest: `/art/companions/${id}-rest.webp`, action: `/art/companions/${id}-action.webp` }])
);

/** Objets magiques peints (vignettes de l'atelier). */
export const PAINTED_OBJECTS: Record<string, string> = Object.fromEntries(
  ["lantern", "drum", "compass", "hat", "pencil", "seed"].map((id) => [id, `/art/objects/${id}.webp`])
);

/* ---------- Héros peint, composé à partir des choix de l'enfant ----------
 * Les images sont produites par scripts/art/build_heroes.py dans un cadre commun
 * (420 × 801) : un corps (tenue × carnation, tête rasée greffée), une coiffure et,
 * si elle existe en peinture, un accessoire. Elles se superposent telles quelles. */

export const PAINTED_HERO_SIZE = { width: 420, height: 801 } as const;
/** Haut habituel de la chevelure dans ce cadre : la silhouette va de là jusqu'aux pieds (en bas). */
export const PAINTED_HERO_TOP = 60;

const PAINTED_SKINS = ["F1C9A5", "D9A27A", "B9794F", "8D5A3B", "6B4128", "4A2C1C"];

function nearestSkin(hex: string): string {
  const rgb = (h: string) => [0, 2, 4].map((i) => parseInt(h.replace("#", "").slice(i, i + 2), 16));
  const [r, g, b] = rgb(hex);
  let best = PAINTED_SKINS[0], dist = Infinity;
  for (const s of PAINTED_SKINS) {
    const [r2, g2, b2] = rgb(s);
    const d = (r - r2) ** 2 + (g - g2) ** 2 + (b - b2) ** 2;
    if (d < dist) { dist = d; best = s; }
  }
  return best;
}

/** Accessoires qui existent en peinture (les autres n'apparaissent que dans le style dessiné). */
export const PAINTED_ACCESSORIES: HeroAppearance["accessory"][] = ["glasses", "strawhat"];

/** Calques du héros peint, du fond vers l'avant. */
/** Le garçon peint : figures complètes (boucles comprises), cadre plus large pour la pose en mouvement. */
export const PAINTED_BOY_SIZE = { width: 600, height: 801 };

export function paintedHeroSize(a: HeroAppearance) {
  return a.figure === "boy" ? PAINTED_BOY_SIZE : PAINTED_HERO_SIZE;
}

/** Suffixe des images de corps selon la corpulence (moyenne : image d'origine). */
function buildSuffix(a: HeroAppearance) {
  return a.build === "slim" || a.build === "round" ? `-${a.build}` : "";
}

/** Calque peint, avec un décalage éventuel (pixels du cadre) pour les accessoires du garçon. */
export type HeroLayer = { src: string; dx?: number; dy?: number };

/** Joues des figures peintes, dans le repère de chaque cadre (voir Makeup.tsx). */
export const PAINTED_FACES = {
  girl: { near: { x: 211, y: 182, r: 15 }, far: { x: 267, y: 172, r: 10 }, squash: 0.75 },
  boyStand: { near: { x: 305, y: 166, r: 13 }, far: { x: 364, y: 159, r: 8 }, squash: 0.75 },
  boyMove: { near: { x: 311, y: 174, r: 13 }, far: { x: 369, y: 166, r: 8 }, squash: 0.75 },
} as const;

/** Visage du héros peint et décalage de la figure (le garçon : décalage mesuré par tenue). */
export function paintedFace(a: HeroAppearance, pose?: "move") {
  if (a.figure !== "boy") return { face: PAINTED_FACES.girl, dx: 0, dy: 0 };
  const p = pose === "move" ? "move" : "stand";
  const [dx, dy] = BOY_ACCESSORY_OFFSETS[`${p}/${a.outfit}-${nearestSkin(a.skin)}`] ?? [0, 0];
  return { face: p === "move" ? PAINTED_FACES.boyMove : PAINTED_FACES.boyStand, dx, dy };
}

export function paintedHeroLayerSpecs(a: HeroAppearance, pose?: "move"): HeroLayer[] {
  if (a.figure !== "boy") return paintedHeroLayers(a).map((src) => ({ src }));
  const p = pose === "move" ? "move" : "stand";
  const body = `${a.outfit}-${nearestSkin(a.skin)}`;
  const hair = fitHair({ figure: "boy", hair: a.hair });
  const own = hair === "coils"; // ses boucles d'origine ; sinon corps sans boucles + tête coiffée
  const [dx, dy] = BOY_ACCESSORY_OFFSETS[`${p}/${body}`] ?? [0, 0];
  const layers: HeroLayer[] = [{ src: `/art/heroes/boy/${p}/${body}${buildSuffix(a)}${own ? "" : "-bald"}.webp` }];
  if (!own) layers.push({ src: `/art/heroes/boy/${p}/head-${hair}-${nearestSkin(a.skin)}.webp`, dx, dy });
  if (a.accessory === "glasses" || a.accessory === "strawhat") {
    layers.push({ src: `/art/heroes/boy/${p}/${a.accessory}.webp`, dx, dy });
  }
  return layers;
}

/** Coiffures dégagées : l'oreille de la fille peinte est redessinée par-dessus les cheveux. */
export const EAR_OVER_HAIR = new Set<HeroAppearance["hair"]>(["puffs", "braids", "coils", "locs", "bantu"]);

export function paintedHeroLayers(a: HeroAppearance, pose?: "move"): string[] {
  if (a.figure === "boy") return paintedHeroLayerSpecs(a, pose).map((l) => l.src);
  const hair = fitHair({ hair: a.hair });
  const layers = [`/art/heroes/body/${a.outfit}-${nearestSkin(a.skin)}${buildSuffix(a)}.webp`, `/art/heroes/hair/${hair}.webp`];
  if (EAR_OVER_HAIR.has(hair)) layers.push(`/art/heroes/ear/${nearestSkin(a.skin)}.webp`);
  if (a.accessory === "glasses") layers.push("/art/heroes/accessory/glasses.webp");
  if (a.accessory === "strawhat" && hair !== "headwrap") {
    layers.push(`/art/heroes/accessory/${hair === "afro" || hair === "puffs" ? "strawhat-high" : "strawhat"}.webp`);
  }
  return layers;
}
