import { L } from "@/lib/i18n/locales";
import type { StoryDefinition } from "../types";

export const noailles: StoryDefinition = {
  slug: "les-oiseaux-de-fer-de-noailles",
  collection: "atelye",
  sortOrder: 4,
  title: L("Les Oiseaux de fer de Noailles", "The Iron Birds of Noailles", "Zwazo fè Noay yo"),
  tagline: L("Quand le marteau chante, le métal s'envole.", "When the hammer sings, the metal takes flight.", "Lè mato a chante, metal la pran vole."),
  synopsis: L(
    "À Noailles, les artisans transforment de vieux fûts de métal en oiseaux, en soleils et en arbres de vie. Dans l'atelier de Bòs Elifèt, les sculptures s'éveillent une nuit et prennent leur envol. Mais le plus petit des oiseaux n'a qu'une aile…",
    "In Noailles, artisans turn old metal drums into birds, suns and trees of life. In Bòs Elifèt's workshop, the sculptures wake up one night and take flight. But the smallest bird has only one wing…",
    "Nan Noay, atizan yo fè zwazo, solèy ak pyebwa lavi ak vye dram metal. Nan atelye Bòs Elifèt, eskilti yo leve yon swa e yo pran vole. Men pi piti zwazo a gen yon sèl zèl…"
  ),
  fictionNote: L(
    "Les sculptures en fer découpé de Noailles ne prennent pas vraiment leur envol, et Bòs Elifèt est un personnage inventé. Mais les artisans de Noailles et leur art du métal martelé existent bel et bien.",
    "The cut-metal sculptures of Noailles don't really fly away, and Bòs Elifèt is an invented character. But the artisans of Noailles and their hammered-metal art truly exist.",
    "Eskilti fè koupe Noay yo pa vole toutbon, e Bòs Elifèt se yon pèsonaj envante. Men atizan Noay yo ak atizay metal yo frape a egziste vre."
  ),
  ageBands: ["3-5", "6-8", "9-12"],
  theme: { from: "#1E1A16", via: "#5A3A22", to: "#B98F4E", accent: "#E2BC7B", ink: "#F5E7CF" },
  coverScene: "iron-birds-sky",
  culture: ["noailles-metal", "proverbs"],
  missions: [
    { id: "wing", label: L("Forger une aile", "Forge a wing", "Fòje yon zèl"), goal: L("forger une nouvelle aile pour le plus petit des oiseaux", "forge a new wing for the smallest bird", "fòje yon zèl tou nèf pou pi piti zwazo a") },
    { id: "sunbird", label: L("Ramener l'oiseau-soleil", "Bring back the sun-bird", "Remennen zwazo solèy la"), goal: L("ramener l'oiseau-soleil qui s'est envolé trop loin", "bring back the sun-bird that flew too far", "remennen zwazo solèy ki vole twò lwen an") },
    { id: "song", label: L("Composer la chanson du marteau", "Compose the hammer song", "Konpoze chante mato a"), goal: L("composer la chanson du marteau qui réveille le métal", "compose the hammer song that wakes the metal", "konpoze chante mato ki reveye metal la") },
  ],
  start: "open",
  nodes: [
    {
      id: "open", scene: "noailles-workshop", next: "call",
      text: L(
        "Tak-tak-tak ! À Noailles, les marteaux chantent du matin au soir. Dans l'atelier de Bòs Elifèt, {hero} regarde un vieux fût de métal devenir, coup après coup, un oiseau aux plumes dentelées. {companion}, {companionKind}, essaie d'imiter le bruit : « Tak-tak… tik ! » Tout le monde éclate de rire.",
        "Tak-tak-tak! In Noailles, hammers sing from morning till night. In Bòs Elifèt's workshop, {hero} watches an old metal drum become, blow after blow, a bird with lacy feathers. {companion}, {companionKind}, tries to imitate the sound: “Tak-tak… tik!” Everyone bursts out laughing.",
        "Tak-tak-tak! Nan Noay, mato yo chante depi maten jous aswè. Nan atelye Bòs Elifèt, {hero} ap gade yon vye dram metal tounen, kou apre kou, yon zwazo ak plim tankou dantèl. {companion}, {companionKind}, eseye fè menm bri a: « Tak-tak… tik! » Tout moun pete ri."
      ),
    },
    {
      id: "call", scene: "iron-birds-sky", next: "journey",
      text: L(
        "Cette nuit-là, la lune passe à travers les découpes du métal et dessine des étoiles sur le sol. Les oiseaux de fer battent des ailes : cling, cling ! Ils s'envolent par la fenêtre. Seul le plus petit reste au sol. « J'ai une seule aile, dit-il. Veux-tu m'aider à {mission} ? »",
        "That night, the moonlight shines through the cut metal and draws stars on the floor. The iron birds flap their wings: cling, cling! They fly out through the window. Only the smallest stays on the ground. “I have only one wing,” it says. “Will you help me {mission}?”",
        "Swa sa a, limyè lalin nan pase nan twou metal koupe yo e li desinen zetwal atè a. Zwazo fè yo bat zèl yo: kleng, kleng! Yo pran vole pa fenèt la. Se sèl pi piti a ki rete atè. « Mwen gen yon sèl zèl, li di. Èske w ap ede m {mission}? »"
      ),
    },
    {
      id: "journey", scene: "noailles-workshop", next: "c1", lengths: ["medium", "long"],
      text: L(
        "{hero} ramasse les outils de Bòs Elifèt : un marteau, un burin, un morceau de vieux fût. « Une vraie sculpture, ça se fait avec patience », rappelle {companion}. Le petit oiseau s'appelle Tikleng. Il raconte qu'avant d'être un oiseau, il était un fût qui transportait de l'huile sur les routes du pays.",
        "{hero} gathers Bòs Elifèt's tools: a hammer, a chisel, a piece of old drum. “A real sculpture takes patience,” {companion} reminds them. The little bird's name is Tikleng. It explains that before being a bird, it was a drum that carried oil along the country's roads.",
        "{hero} ranmase zouti Bòs Elifèt yo: yon mato, yon sizo fè, yon moso vye dram. « Yon vrè eskilti mande pasyans », {companion} raple. Ti zwazo a rele Tikleng. Li rakonte, anvan l te tounen zwazo, li te yon dram ki te konn transpòte lwil sou wout peyi a."
      ),
    },
    {
      id: "c1", scene: "iron-birds-sky",
      text: L(
        "Pour réussir, il faut le chant des grands oiseaux de fer. Mais ils se sont envolés dans deux directions : une moitié vers la mer, l'autre vers la montagne. Tikleng sautille, inquiet : « Lesquels suivre, {hero} ? »",
        "To succeed, they need the song of the great iron birds. But the birds flew off in two directions: half toward the sea, half toward the mountain. Tikleng hops about, worried: “Which ones should we follow, {hero}?”",
        "Pou reyisi, fòk yo gen chante gwo zwazo fè yo. Men yo pran vole nan de direksyon: yon mwatye al bò lanmè, lòt mwatye a al bò mòn. Tikleng ap sote, li enkyete: « Kilès pou n swiv, {hero}? »"
      ),
      choice: {
        key: "c1",
        prompt: L("Qui suivre ?", "Who to follow?", "Kilès pou n swiv?"),
        options: [
          { id: "sea", label: L("Les oiseaux de la mer", "The sea birds", "Zwazo lanmè yo"), next: "c1-sea" },
          { id: "mountain", label: L("Les oiseaux de la montagne", "The mountain birds", "Zwazo mòn yo"), next: "c1-mountain" },
        ],
      },
    },
    {
      id: "c1-sea", scene: "iron-birds-sea", next: "place",
      text: L(
        "Au bord de la mer, les oiseaux de fer volent au ras des vagues, et leurs ailes renvoient la lumière comme des miroirs. Une sirène de métal, sculptée elle aussi à Noailles, sort de l'eau et offre à Tikleng une écaille de cuivre : « Pour ton aile, petit frère. »",
        "At the seashore, the iron birds skim the waves, and their wings flash the light like mirrors. A metal mermaid, also sculpted in Noailles, rises from the water and gives Tikleng a copper scale: “For your wing, little brother.”",
        "Bò lanmè a, zwazo fè yo ap vole ra vag yo, e zèl yo voye limyè a tankou glas. Yon sirèn metal, yo te fè l nan Noay tou, soti nan dlo a e li bay Tikleng yon kal kwiv: « Pou zèl ou, ti frè. »"
      ),
    },
    {
      id: "c1-mountain", scene: "mountain-pines", next: "place",
      text: L(
        "Sur la montagne, les oiseaux de fer se sont posés sur un grand arbre de vie en métal, aux branches pleines de fleurs découpées. Le vent les fait tinter comme des clochettes. Le plus vieil oiseau descend et dépose dans les mains de {hero} une feuille de fer, légère comme du papier.",
        "On the mountain, the iron birds have landed on a great metal tree of life, its branches full of cut-out flowers. The wind makes them jingle like little bells. The oldest bird flies down and places in {hero}'s hands an iron leaf, light as paper.",
        "Sou mòn nan, zwazo fè yo poze sou yon gwo pyebwa lavi an metal, ak branch ki plen flè koupe. Van an fè yo sonnen tankou ti klòch. Pi vye zwazo a desann e li mete nan men {hero} yon fèy fè, lejè tankou papye."
      ),
    },
    { id: "place", scene: "iron-market", isPlacePage: true, next: "mid", text: L("", "", "") },
    {
      id: "mid", scene: "noailles-workshop", next: "c2", lengths: ["long"],
      text: L(
        "De retour à l'atelier, le travail commence. Tak… tak… tak… Le métal résiste, se tord, se froisse. {hero} a envie d'abandonner. Alors {companion} chuchote : « Piti piti zwazo fè nich li. » Petit à petit, l'oiseau fait son nid. Avec le pouvoir de {power}, {hero} trouve enfin le bon geste.",
        "Back at the workshop, the work begins. Tak… tak… tak… The metal resists, bends, crumples. {hero} feels like giving up. Then {companion} whispers: “Piti piti zwazo fè nich li.” Little by little, the bird builds its nest. With the power to {power}, {hero} finally finds the right move.",
        "Lè yo tounen nan atelye a, travay la kòmanse. Tak… tak… tak… Metal la reziste, li tòde, li chifonnen. {hero} anvi bay legen. Lè sa a, {companion} di tou ba: « Piti piti zwazo fè nich li. » Avèk pouvwa pou {power}, {hero} finalman jwenn bon jan fason an."
      ),
    },
    {
      id: "c2", scene: "noailles-workshop",
      text: L(
        "La nouvelle aile est presque prête. Il ne manque que les motifs à découper. {hero} pose {object} sur l'établi pour s'inspirer, et réfléchit avec {trait}. Quels motifs donneront à Tikleng la force de voler ?",
        "The new wing is almost ready. All that's missing are the patterns to cut out. {hero} sets {object} on the workbench for inspiration, and thinks with {trait}. Which patterns will give Tikleng the strength to fly?",
        "Nouvo zèl la prèske pare. Se sèlman desen pou koupe ki manke. {hero} mete {object} sou tab travay la pou l jwenn enspirasyon, e l ap reflechi ak {trait}. Ki desen ki pral bay Tikleng fòs pou l vole?"
      ),
      choice: {
        key: "c2",
        prompt: L("Quels motifs découper ?", "Which patterns to cut?", "Ki desen pou koupe?"),
        options: [
          { id: "stars", label: L("Des étoiles", "Stars", "Zetwal"), next: "end-stars" },
          { id: "hearts", label: L("Des cœurs et des fleurs", "Hearts and flowers", "Kè ak flè"), next: "end-hearts" },
        ],
      },
    },
    {
      id: "end-stars", scene: "iron-birds-sky", ending: true,
      text: L(
        "{hero} découpe des étoiles, une à une. Quand la lune traverse la nouvelle aile, Tikleng se couvre de constellations. Il bat des ailes… et s'envole ! Toute la volée revient le chercher, et la mission est réussie. Au matin, Bòs Elifèt trouve sur l'établi une petite sculpture signée « {hero} ». « Un talent pour {talent} et des mains d'artisan ! » dit-il, fier.",
        "{hero} cuts out stars, one by one. When moonlight passes through the new wing, Tikleng is covered in constellations. It flaps… and takes off! The whole flock comes back for it, and the mission is a success. In the morning, Bòs Elifèt finds a small sculpture on the workbench signed “{hero}”. “A gift for {talent} and an artisan's hands!” he says proudly.",
        "{hero} koupe zetwal, youn apre lòt. Lè limyè lalin nan travèse nouvo zèl la, Tikleng kouvri ak konstelasyon. Li bat zèl li… e li pran vole! Tout bann zwazo yo tounen vin chèche l, e misyon an reyisi. Nan maten, Bòs Elifèt jwenn yon ti eskilti sou tab travay la, siyen « {hero} ». « Yon talan pou {talent} ak men yon atizan! » li di, li fyè."
      ),
      echoes: {
        "c1:sea": L("Sur l'aile, l'écaille de cuivre de la sirène brille comme un soleil.", "On the wing, the mermaid's copper scale shines like a sun.", "Sou zèl la, kal kwiv sirèn nan klere tankou yon solèy."),
        "c1:mountain": L("Et la feuille de fer de l'arbre de vie tinte doucement à chaque battement.", "And the iron leaf from the tree of life jingles softly with each beat.", "E fèy fè pyebwa lavi a ap sonnen dousman chak fwa l bat zèl."),
      },
    },
    {
      id: "end-hearts", scene: "iron-birds-sky", ending: true,
      text: L(
        "{hero} découpe des cœurs et des fleurs. La nouvelle aile est si belle que les autres oiseaux viennent l'admirer. Tikleng prend son élan… et s'envole en dessinant un grand cœur dans le ciel ! La mission est réussie. Depuis, à Noailles, on raconte qu'un enfant avec un talent pour {talent} a appris aux oiseaux de fer à voler avec le cœur.",
        "{hero} cuts out hearts and flowers. The new wing is so beautiful that the other birds come to admire it. Tikleng takes a run-up… and flies off, drawing a big heart in the sky! The mission is a success. Since then, people in Noailles say that a child with a gift for {talent} taught the iron birds to fly with their hearts.",
        "{hero} koupe kè ak flè. Nouvo zèl la tèlman bèl, lòt zwazo yo vin admire l. Tikleng pran elan… e li pran vole, l ap desinen yon gwo kè nan syèl la! Misyon an reyisi. Depi lè sa a, nan Noay, moun rakonte yon timoun ki te gen talan pou {talent} te aprann zwazo fè yo vole ak kè yo."
      ),
      echoes: {
        "c1:sea": L("Et la sirène de métal, depuis la mer, applaudit avec ses nageoires.", "And the metal mermaid, from the sea, claps her fins.", "E sirèn metal la, depi nan lanmè a, ap bat bravo ak najwa l."),
        "c1:mountain": L("Sur la montagne, l'arbre de vie fleurit d'un nouveau cœur de fer.", "On the mountain, the tree of life blooms with a new iron heart.", "Sou mòn nan, pyebwa lavi a fleri ak yon nouvo kè an fè."),
      },
    },
  ],
};
