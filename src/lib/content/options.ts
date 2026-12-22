import { L, type LText } from "@/lib/i18n/locales";
import type { AgeBand, BookLength, HeroAppearance, Place } from "./types";

export type Option = { id: string; label: LText; hint?: LText };

/* ---------- Apparence (avatars illustrés, aucune photo) ---------- */

export const SKIN_TONES = ["#F1C9A5", "#D9A27A", "#B9794F", "#8D5A3B", "#6B4128", "#4A2C1C"];
export const HAIR_COLORS = ["#1B1210", "#3A2218", "#5E3620", "#8A5A2B", "#C9C2BA"];
export const OUTFIT_COLORS = ["#6950B5", "#4A9B98", "#E2BC7B", "#C8553D", "#2F6FB5", "#E78FB3", "#3E8E4F", "#F5E7CF"];

export const HAIR_STYLES: { id: HeroAppearance["hair"]; label: LText }[] = [
  { id: "afro", label: L("Afro", "Afro", "Afwo") },
  { id: "puffs", label: L("Deux pompons", "Two puffs", "De ti boul") },
  { id: "braids", label: L("Tresses", "Braids", "Très") },
  { id: "coils", label: L("Boucles courtes", "Short coils", "Ti cheve kout") },
  { id: "locs", label: L("Locks", "Locs", "Lòk") },
  { id: "bantu", label: L("Nœuds bantous", "Bantu knots", "Ne bantou") },
  { id: "headwrap", label: L("Mouchwa (foulard)", "Headwrap (mouchwa)", "Mouchwa") },
];

/** Coiffures du garçon peint : ses boucles d'origine, puis huit coiffures peintes. */
export const BOY_HAIR_STYLES: { id: HeroAppearance["hair"]; label: LText }[] = [
  { id: "coils", label: L("Boucles courtes", "Short coils", "Ti cheve kout") },
  { id: "crop", label: L("Coupe courte", "Short crop", "Cheve koupe kout") },
  { id: "afroShort", label: L("Afro court", "Short afro", "Ti afwo") },
  { id: "taper", label: L("Dégradé", "Taper fade", "Degrade") },
  { id: "cornrows", label: L("Tresses collées", "Cornrows", "Très kole") },
  { id: "locsShort", label: L("Locks courtes", "Short locs", "Ti lòk") },
  { id: "twists", label: L("Vanilles", "Two-strand twists", "Vaniy") },
  { id: "sponge", label: L("Boucles éponge", "Sponge twists", "Boukle eponj") },
  { id: "afroBig", label: L("Afro volume", "Big afro", "Gwo afwo") },
];

export const ALL_HAIR_IDS = [...new Set([...HAIR_STYLES, ...BOY_HAIR_STYLES].map((h) => h.id))];

export function hairStylesFor(a: Pick<HeroAppearance, "figure">) {
  return a.figure === "boy" ? BOY_HAIR_STYLES : HAIR_STYLES;
}

/** Coiffure valide pour la figure choisie (sinon la plus proche de sa liste). */
export function fitHair(a: Pick<HeroAppearance, "figure" | "hair">): HeroAppearance["hair"] {
  if (hairStylesFor(a).some((h) => h.id === a.hair)) return a.hair;
  if (a.figure === "boy") return a.hair === "afro" ? "afroBig" : a.hair === "braids" ? "cornrows" : a.hair === "locs" ? "locsShort" : "coils";
  return drawnHair(a.hair);
}

/** Coiffure utilisée par le héros dessiné (les coiffures du garçon prennent la plus proche). */
export function drawnHair(h: HeroAppearance["hair"]): HeroAppearance["hair"] {
  const map: Partial<Record<HeroAppearance["hair"], HeroAppearance["hair"]>> = {
    crop: "coils", afroShort: "afro", taper: "coils", cornrows: "braids", locsShort: "locs", twists: "locs", sponge: "coils", afroBig: "afro",
  };
  return map[h] ?? h;
}

export const OUTFITS: { id: HeroAppearance["outfit"]; label: LText }[] = [
  { id: "karabela", label: L("Tenue karabela", "Karabela outfit", "Rad karabela") },
  { id: "overalls", label: L("Salopette d'inventeur", "Inventor overalls", "Salopèt envantè") },
  { id: "tunic", label: L("Tunique brodée", "Embroidered tunic", "Tinik bwode") },
  { id: "explorer", label: L("Veste d'exploration", "Explorer jacket", "Vès eksploratè") },
  { id: "dress", label: L("Robe à volants", "Ruffled dress", "Wòb ak volan") },
  { id: "shirt", label: L("Chemise à fleurs", "Flower shirt", "Chemiz ak flè") },
];

export const ACCESSORIES: { id: HeroAppearance["accessory"]; label: LText }[] = [
  { id: "none", label: L("Aucun", "None", "Okenn") },
  { id: "glasses", label: L("Lunettes", "Glasses", "Linèt") },
  { id: "strawhat", label: L("Chapeau de paille", "Straw hat", "Chapo pay") },
  { id: "headband", label: L("Bandeau", "Headband", "Bandò") },
  { id: "scarf", label: L("Écharpe d'étoiles", "Star scarf", "Echap zetwal") },
  { id: "backpack", label: L("Sac d'aventure", "Adventure bag", "Sak avanti") },
];

export const BUILDS: { id: NonNullable<HeroAppearance["build"]>; label: LText }[] = [
  { id: "slim", label: L("Fine", "Slim", "Mens") },
  { id: "medium", label: L("Moyenne", "Medium", "Mwayen") },
  { id: "round", label: L("Ronde", "Round", "Won") },
];

/** Le maquillage de fête n'est proposé qu'aux filles (pas au garçon peint). */
export function canWearMakeup(a: Pick<HeroAppearance, "figure">): boolean {
  return a.figure !== "boy";
}

export const MAKEUPS: { id: NonNullable<HeroAppearance["makeup"]>; label: LText }[] = [
  { id: "none", label: L("Aucun", "None", "Okenn") },
  { id: "blush", label: L("Joues roses", "Rosy cheeks", "Machwè woz") },
  { id: "glitter", label: L("Paillettes dorées", "Gold glitter", "Ti payèt lò") },
  { id: "stars", label: L("Étoiles de Kanaval", "Carnival stars", "Zetwal Kanaval") },
  { id: "flower", label: L("Fleur d'hibiscus", "Hibiscus flower", "Flè choublak") },
];

/* ---------- Personnalité, talents, compagnons ---------- */

/** `phrase` est un groupe nominal utilisé dans les histoires : « Avec {trait}, … ». */
export const PERSONALITIES: (Option & { phrase: LText })[] = [
  { id: "brave", label: L("Courageux·se", "Brave", "Brav"), phrase: L("son courage", "great courage", "kouraj li") },
  { id: "curious", label: L("Curieux·se", "Curious", "Kirye"), phrase: L("sa curiosité", "boundless curiosity", "kiryozite li") },
  { id: "dreamy", label: L("Rêveur·se", "Dreamy", "Rèvè"), phrase: L("son regard rêveur", "a dreamer's eyes", "je rèvè li") },
  { id: "funny", label: L("Drôle", "Funny", "Komik"), phrase: L("son grand rire", "a big bright laugh", "gwo ri li") },
  { id: "kind", label: L("Généreux·se", "Kind", "Bon kè"), phrase: L("son bon cœur", "a kind heart", "bon kè li") },
  { id: "clever", label: L("Malin·e", "Clever", "Entelijan"), phrase: L("son esprit malin", "a clever mind", "lespri fen li") },
];

export const TALENTS: (Option & { phrase: LText })[] = [
  { id: "dance", label: L("Danse", "Dance", "Dans"), phrase: L("la danse", "dancing", "dans") },
  { id: "drawing", label: L("Dessin", "Drawing", "Desen"), phrase: L("le dessin", "drawing", "desen") },
  { id: "singing", label: L("Chant", "Singing", "Chante"), phrase: L("le chant", "singing", "chante") },
  { id: "stories", label: L("Contes", "Storytelling", "Kont"), phrase: L("les contes", "storytelling", "rakonte kont") },
  { id: "numbers", label: L("Calcul", "Numbers", "Kalkil"), phrase: L("le calcul", "numbers", "kalkil") },
  { id: "inventing", label: L("Invention", "Inventing", "Envante"), phrase: L("l'invention", "inventing", "envante bagay") },
  { id: "swimming", label: L("Nage", "Swimming", "Naje"), phrase: L("la nage", "swimming", "naje") },
  { id: "drums", label: L("Tambour", "Drumming", "Tanbou"), phrase: L("le tambour", "drumming", "tanbou") },
];

export type Companion = Option & { name: string; kind: LText; color: string; shape: "bird" | "donkey" | "gecko" | "conch" | "kite" | "star" };

/** `kind` est un groupe nominal avec article : « {companion}, {companionKind}, … ». */
export const COMPANIONS: Companion[] = [
  { id: "zanzi", name: "Zanzi", shape: "bird", color: "#4A9B98", label: L("Zanzi, le colibri", "Zanzi the hummingbird", "Zanzi, ti kolibri a"), kind: L("un colibri plus rapide qu'une étincelle", "a hummingbird faster than a spark", "yon ti kolibri ki pi rapid pase yon etensèl") },
  { id: "bourik", name: "Ti Bourik", shape: "donkey", color: "#9A8A7A", label: L("Ti Bourik, l'âne savant", "Ti Bourik the wise donkey", "Ti Bourik, bourik save a"), kind: L("un petit âne qui connaît tous les chemins", "a little donkey who knows every path", "yon ti bourik ki konnen tout chemen") },
  { id: "mabouya", name: "Mabouya", shape: "gecko", color: "#7DBA5A", label: L("Mabouya, le lézard farceur", "Mabouya the trickster lizard", "Mabouya, zandolit malen an"), kind: L("un petit lézard vert très farceur", "a playful little green lizard", "yon ti zandolit vèt ki renmen fè blag") },
  { id: "lanbi", name: "Lanbi", shape: "conch", color: "#E8A0A0", label: L("Lanbi, le coquillage qui parle", "Lanbi the talking conch", "Lanbi ki konn pale a"), kind: L("un coquillage rose qui parle avec la voix de la mer", "a pink conch shell that speaks with the voice of the sea", "yon kokiy woz ki pale ak vwa lanmè a") },
  { id: "kap", name: "Kap", shape: "kite", color: "#E2BC7B", label: L("Kap, le cerf-volant vivant", "Kap the living kite", "Kap, sèvolan vivan an"), kind: L("un cerf-volant vivant aux longues queues de papier", "a living kite with long paper tails", "yon sèvolan vivan ak de long ke papye") },
  { id: "tizetwal", name: "Ti Zetwal", shape: "star", color: "#F0D7A6", label: L("Ti Zetwal, la petite étoile", "Ti Zetwal the little star", "Ti Zetwal"), kind: L("une toute petite étoile tombée du ciel", "a tiny star fallen from the sky", "yon ti zetwal ki te tonbe soti nan syèl la") },
];

/* ---------- Atelier : pouvoirs, objets magiques ---------- */

/** `phrase` s'insère après « le pouvoir de » / « the power to » / « pouvwa pou ». */
export const POWERS: (Option & { phrase: LText })[] = [
  { id: "trees", label: L("Parler aux arbres", "Talk to trees", "Pale ak pyebwa"), phrase: L("parler aux arbres", "talk to trees", "pale ak pyebwa yo") },
  { id: "fly", label: L("Voler comme un cerf-volant", "Fly like a kite", "Vole tankou yon kap"), phrase: L("voler comme un cerf-volant", "fly like a kite", "vole tankou yon kap") },
  { id: "colors", label: L("Faire chanter les couleurs", "Make colors sing", "Fè koulè yo chante"), phrase: L("faire chanter les couleurs", "make colors sing", "fè koulè yo chante") },
  { id: "wind", label: L("Deviner les secrets du vent", "Hear the wind's secrets", "Tande sekrè van an"), phrase: L("deviner les secrets du vent", "hear the secrets of the wind", "tande sekrè van an") },
  { id: "water", label: L("Respirer sous l'eau", "Breathe underwater", "Respire anba dlo"), phrase: L("respirer sous l'eau", "breathe underwater", "respire anba dlo") },
  { id: "doors", label: L("Dessiner des portes magiques", "Draw magic doors", "Desinen pòt majik"), phrase: L("dessiner des portes magiques", "draw magic doors", "desinen pòt majik") },
];

/** `phrase` contient l'article : « {hero} sort {object} ». */
export const MAGIC_OBJECTS: (Option & { phrase: LText; glyph: string })[] = [
  { id: "lantern", glyph: "🏮", label: L("Lanterne en fer-blanc", "Tin lantern", "Lantèn fèblan"), phrase: L("la lanterne en fer-blanc", "the tin lantern", "lantèn fèblan an") },
  { id: "drum", glyph: "🥁", label: L("Tambour de poche", "Pocket drum", "Ti tanbou pòch"), phrase: L("le tambour de poche", "the pocket drum", "ti tanbou pòch la") },
  { id: "compass", glyph: "🐚", label: L("Boussole-coquillage", "Seashell compass", "Bousòl kokiyaj"), phrase: L("la boussole-coquillage", "the seashell compass", "bousòl kokiyaj la") },
  { id: "hat", glyph: "👒", label: L("Chapeau de paille brodé", "Embroidered straw hat", "Chapo pay bwode"), phrase: L("le chapeau de paille brodé", "the embroidered straw hat", "chapo pay bwode a") },
  { id: "pencil", glyph: "✏️", label: L("Crayon d'étoiles", "Star pencil", "Kreyon zetwal"), phrase: L("le crayon d'étoiles", "the star pencil", "kreyon zetwal la") },
  { id: "seed", glyph: "🌱", label: L("Graine de mangue dorée", "Golden mango seed", "Grenn mango an lò"), phrase: L("la graine de mangue dorée", "the golden mango seed", "grenn mango an lò a") },
];

/* ---------- Lieux à explorer (insérés dans toute aventure) ---------- */

export const PLACES: Place[] = [
  {
    id: "bassin-bleu", scene: "waterfall", culture: "bassin-bleu",
    name: L("Bassin Bleu", "Bassin Bleu", "Basen Ble"),
    text: L(
      "En chemin, {hero} et {companion} font un détour par Bassin Bleu, près de Jacmel. L'eau tombe en cascades dans des bassins si bleus qu'on dirait des morceaux de ciel posés dans la montagne. Une goutte d'eau rieuse murmure : « Celui qui a le pouvoir de {power} trouve toujours son chemin. » Rafraîchis, ils repartent.",
      "On the way, {hero} and {companion} take a detour to Bassin Bleu, near Jacmel. Water tumbles in cascades into pools so blue they look like pieces of sky set in the mountain. A giggling drop of water whispers: “Whoever has the power to {power} always finds the way.” Refreshed, they set off again.",
      "Sou wout la, {hero} ak {companion} pase bò Basen Ble, toupre Jakmèl. Dlo a tonbe an kaskad nan basen ki tèlman ble, ou ta di se moso syèl yo mete nan mòn nan. Yon ti gout dlo ki renmen ri di tou ba: « Moun ki gen pouvwa pou {power} toujou jwenn chemen l. » Yo rafrechi, epi yo kontinye wout yo."
    ),
  },
  {
    id: "mache-an-fe", scene: "iron-market", culture: "marche-en-fer",
    name: L("Marché en Fer", "Iron Market", "Mache an Fè"),
    text: L(
      "Leur route passe par le Marché en Fer de Port-au-Prince, avec ses tours rouges et vertes. Entre les paniers de mangues, les tableaux colorés et les sacs de café, une marchande fait un clin d'œil à {hero} : « Prends ce petit pain, il porte bonheur aux voyageurs. » {companion} en garde une miette pour plus tard.",
      "Their road passes through the Iron Market of Port-au-Prince, with its red and green towers. Between baskets of mangoes, bright paintings and sacks of coffee, a market woman winks at {hero}: “Take this little bread roll, it brings luck to travelers.” {companion} saves a crumb for later.",
      "Wout yo pase nan Mache an Fè Pòtoprens, ak gwo tou wouj e vèt li yo. Ant panye mango, tablo kolore ak sak kafe, yon machann bat je pou {hero}: « Pran ti pen sa a, li pote chans pou vwayajè. » {companion} kenbe yon ti myèt pou pita."
    ),
  },
  {
    id: "massif-selle", scene: "mountain-pines", culture: "massif-selle",
    name: L("Les pins du massif de la Selle", "The pines of the Massif de la Selle", "Pen mòn La Sèl yo"),
    text: L(
      "Ils grimpent ensuite dans le massif de la Selle, là où se dresse le plus haut sommet d'Haïti. L'air est frais, les pins sentent bon la résine et le brouillard joue à cache-cache. Du haut d'un rocher, {hero} voit les montagnes s'enchaîner à l'infini. {companion} sourit : « Dèyè mòn, gen mòn ! Derrière les montagnes, il y a des montagnes. »",
      "Next they climb into the Massif de la Selle, home of Haiti's highest peak. The air is cool, the pines smell of resin and the mist plays hide-and-seek. From the top of a rock, {hero} sees mountains rolling on forever. {companion} smiles: “Dèyè mòn, gen mòn! Beyond the mountains, there are more mountains.”",
      "Apre sa, yo monte nan mòn La Sèl, kote pi wo tèt mòn Ayiti a ye. Lè a fre, pyebwa pen yo santi bon, e bwouya a ap jwe kache kache. Sou tèt yon gwo wòch, {hero} wè mòn yo youn dèyè lòt san fen. {companion} souri: « Dèyè mòn, gen mòn! »"
    ),
  },
  {
    id: "jacmel", scene: "carnival", culture: "jacmel-masks",
    name: L("Les masques de Jacmel", "The masks of Jacmel", "Mask Jakmèl yo"),
    text: L(
      "Le voyage passe par Jacmel, ville d'artistes, où des masques en papier mâché sèchent au soleil : dragons, oiseaux géants, lions aux moustaches dorées. Soudain, les masques se mettent à danser ! L'un d'eux s'incline devant {hero} : « Les artistes de Jacmel nous ont donné vie. Va, et crée toi aussi ! »",
      "The journey passes through Jacmel, a town of artists, where papier-mâché masks dry in the sun: dragons, giant birds, lions with golden whiskers. Suddenly, the masks begin to dance! One of them bows to {hero}: “The artists of Jacmel gave us life. Go, and create something too!”",
      "Vwayaj la pase Jakmèl, vil atis yo, kote mask an papye mache ap seche nan solèy: dragon, gwo zwazo, lyon ak moustach an lò. Toudenkou, mask yo kòmanse danse! Youn ladan yo bese tèt devan {hero}: « Se atis Jakmèl yo ki ban nou lavi. Ale, kreye tou! »"
    ),
  },
  {
    id: "ile-a-vache", scene: "island", culture: "ile-a-vache",
    name: L("Île-à-Vache", "Île-à-Vache", "Ilavach"),
    text: L(
      "Un bateau de pêcheur les dépose à Île-à-Vache, au sud d'Haïti. Le sable est doux, les cocotiers se balancent et des barques colorées dansent sur l'eau claire. {companion} ramasse un coquillage qui chante tout bas. {hero} le pose contre son oreille et entend la mer raconter mille voyages.",
      "A fishing boat drops them at Île-à-Vache, off the south coast of Haiti. The sand is soft, coconut palms sway and colorful boats dance on the clear water. {companion} picks up a shell that sings very softly. {hero} holds it to one ear and hears the sea telling a thousand journeys.",
      "Yon bato pechè depoze yo Ilavach, nan sid Ayiti. Sab la dous, pye kokoye yo ap balanse, e ti kannòt kolore ap danse sou dlo klè a. {companion} ranmase yon kokiy ki chante tou dousman. {hero} mete l sou zòrèy, li tande lanmè a ap rakonte mil vwayaj."
    ),
  },
  {
    id: "etang-saumatre", scene: "lake-flamingos", culture: "etang-saumatre",
    name: L("L'Étang Saumâtre", "Étang Saumâtre lake", "Letan Somat"),
    text: L(
      "Ils longent l'Étang Saumâtre, le plus grand lac d'Haïti. Des flamants roses se tiennent sur une patte, et au loin, un crocodile américain fait la sieste au soleil. « On le salue de loin, dit {companion}. Ici, c'est chez lui. » {hero} fait un grand signe, et le lac renvoie mille reflets dorés.",
      "They travel along Étang Saumâtre, the largest lake in Haiti. Pink flamingos stand on one leg, and far away, an American crocodile naps in the sun. “We greet him from a distance,” says {companion}. “This is his home.” {hero} waves, and the lake sends back a thousand golden sparkles.",
      "Yo pase bò Letan Somat, pi gwo lak Ayiti. Flamingo woz kanpe sou yon sèl pye, e byen lwen, yon kwokodil ameriken ap fè yon ti dòmi nan solèy. « Nou salye l de lwen, {companion} di. Isit la, se lakay li. » {hero} fè l siy, e lak la voye mil ti klere an lò tounen."
    ),
  },
];

/* ---------- Âges, longueurs, crédits ---------- */

export const AGE_BANDS: { id: AgeBand; label: LText; defaultLength: BookLength }[] = [
  { id: "3-5", label: L("3–5 ans", "Ages 3–5", "3–5 an"), defaultLength: "short" },
  { id: "6-8", label: L("6–8 ans", "Ages 6–8", "6–8 an"), defaultLength: "medium" },
  { id: "9-12", label: L("9–12 ans", "Ages 9–12", "9–12 an"), defaultLength: "long" },
];

export function ageBandFor(age: number): AgeBand {
  if (age <= 5) return "3-5";
  if (age <= 8) return "6-8";
  return "9-12";
}

export const LENGTHS: { id: BookLength; label: LText; pages: number; credits: number }[] = [
  { id: "short", label: L("Courte", "Short", "Kout"), pages: 7, credits: 1 },
  { id: "medium", label: L("Moyenne", "Medium", "Mwayen"), pages: 8, credits: 2 },
  { id: "long", label: L("Longue", "Long", "Long"), pages: 9, credits: 3 },
];

export function lengthCredits(length: BookLength): number {
  return LENGTHS.find((l) => l.id === length)?.credits ?? 2;
}

export function findOption<T extends { id: string }>(list: T[], id: string): T | undefined {
  return list.find((o) => o.id === id);
}
