import type { LText } from "@/lib/i18n/locales";

export type AgeBand = "3-5" | "6-8" | "9-12";
export type BookLength = "short" | "medium" | "long";

/** Décors illustrés disponibles (rendus en SVG, cf. components/art/Scene.tsx). */
export const SCENE_KEYS = [
  "lakou-night", "taptap-street", "taptap-sky", "cloud-market", "milk-river", "comet-storm",
  "citadel-mountain", "citadel-inside", "citadel-summit",
  "mango-tree", "mango-roots", "mango-memories",
  "noailles-workshop", "iron-birds-sky", "iron-birds-sea",
  "gingerbread-night", "gingerbread-growing", "gingerbread-rain", "moon-balcony",
  "blank-book", "future-city", "song-sky",
  "waterfall", "iron-market", "mountain-pines", "carnival", "island", "lake-flamingos",
  "dawn-home",
  "kite-race", "whirlwind", "sea-storm", "reef", "shipwreck",
] as const;
export type SceneKey = (typeof SCENE_KEYS)[number];

export type StoryChoice = {
  /** Clé de décision mémorisée (ex. "c1"). */
  key: string;
  prompt: LText;
  options: { id: string; label: LText; next: string }[];
};

export type StoryNode = {
  id: string;
  scene: SceneKey;
  /** Texte avec variables : {hero} {companion} {companionKind} {power} {object} {mission} {talent} {trait} {place}. */
  text: LText;
  /** Longueurs pour lesquelles la page est incluse (toutes par défaut). */
  lengths?: BookLength[];
  next?: string;
  choice?: StoryChoice;
  ending?: boolean;
  /** Phrase ajoutée à une fin selon une décision antérieure : { "c1:river": {...} }. */
  echoes?: Record<string, LText>;
  /** Page spéciale : le lieu choisi par l'enfant est inséré ici. */
  isPlacePage?: boolean;
  /** Pose du héros peint sur cette page (par défaut : debout). */
  pose?: "move";
};

export type StoryDefinition = {
  slug: string;
  collection: string;
  sortOrder: number;
  title: LText;
  tagline: LText;
  synopsis: LText;
  /** Ce qui est inventé dans l'histoire (distinction réel / merveilleux). */
  fictionNote: LText;
  ageBands: AgeBand[];
  theme: { from: string; via: string; to: string; accent: string; ink: string };
  coverScene: SceneKey;
  missions: { id: string; label: LText; goal: LText }[];
  /** Entrées de la base culturelle présentées dans « Derrière la magie ». */
  culture: string[];
  start: string;
  nodes: StoryNode[];
};

export type Collection = {
  slug: string;
  sortOrder: number;
  name: string; // nom créole, identique dans toutes les langues
  title: LText;
  description: LText;
  color: string;
  icon: SceneKey;
  upcoming?: LText[];
};

export type CultureSource = { label: string; url?: string; publisher?: string };
export type CultureEntry = {
  slug: string;
  title: LText;
  body: LText;
  /** Ce qui relève de faits réels (toujours vrai dans cette base) — la fiction est décrite dans StoryDefinition.fictionNote. */
  sources: CultureSource[];
};

export type Place = {
  id: string;
  name: LText;
  scene: SceneKey;
  culture: string;
  text: LText;
};

export type HeroAppearance = {
  skin: string;
  hair:
    | "afro" | "puffs" | "braids" | "coils" | "locs" | "bantu" | "headwrap"
    // coiffures du garçon peint
    | "crop" | "afroShort" | "taper" | "cornrows" | "locsShort" | "twists" | "sponge" | "afroBig";
  hairColor: string;
  outfit: "karabela" | "overalls" | "tunic" | "explorer" | "dress" | "shirt";
  outfitColor: string;
  accessory: "none" | "glasses" | "strawhat" | "headband" | "scarf" | "backpack";
  /** Personnage peint : « boy » = le garçon (ses boucles, deux poses) ; absent = personnage à coiffures interchangeables. */
  figure?: "boy";
  /** Maquillage de jeu (joues roses, paillettes, étoiles ou fleur de Kanaval). */
  makeup?: "none" | "blush" | "glitter" | "stars" | "flower";
  /** Corpulence (par défaut : moyenne). */
  build?: "slim" | "medium" | "round";
};

export type HeroInput = {
  name: string;
  age: number;
  appearance: HeroAppearance;
  personality: string;
  talents: string[];
  companion: string;
};

/** Fiche de référence persistée avec le héros : sert à la cohérence visuelle (SVG et IA). */
export type ReferenceSheet = {
  /** v1 : la description contenait le prénom ; v2 : description sans prénom. */
  version: 1 | 2;
  name: string;
  appearance: HeroAppearance;
  companion: string;
  /** Description textuelle stable utilisée comme préfixe des requêtes de génération d'images. */
  promptEn: string;
};

export type BookSelections = {
  missionId: string;
  powerId: string;
  objectId: string;
  placeId: string;
};

export type ResolvedChoice = { key: string; prompt: string; options: { id: string; label: string; next: string }[] };

export type ResolvedPage = {
  id: string;
  scene: SceneKey;
  pose?: "move";
  text: string;
  next?: string;
  choice?: ResolvedChoice;
  ending?: boolean;
  /** Phrases d'écho, sélectionnées à la lecture selon les décisions prises. */
  echoes?: Record<string, string>;
  /** URL d'illustration générée par IA (si disponible) — sinon rendu SVG. */
  imageUrl?: string;
  /** Illustration masquée après un signalement, en attente de revue par l'équipe. */
  hiddenImageUrl?: string;
};

export type BehindMagicItem = { slug: string; title: string; body: string; sources: CultureSource[]; reviewStatus: string };

export type BookContent = {
  version: 1;
  title: string;
  subtitle: string;
  start: string;
  pages: ResolvedPage[];
  behindMagic: BehindMagicItem[];
  fictionNote: string;
  theme: StoryDefinition["theme"];
  coverScene: SceneKey;
};
