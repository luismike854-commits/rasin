import { L } from "@/lib/i18n/locales";
import type { StoryDefinition } from "../types";

export const citadelle: StoryDefinition = {
  slug: "le-secret-de-la-citadelle",
  collection: "rasin",
  sortOrder: 2,
  title: L("Le Secret de la Citadelle", "The Secret of the Citadelle", "Sekrè Sitadèl la"),
  tagline: L("Les vieilles pierres ont une voix.", "The old stones have a voice.", "Vye wòch yo gen yon vwa."),
  synopsis: L(
    "Au sommet d'une montagne du Nord, la Citadelle veille sur l'horizon depuis deux siècles. Lors d'une visite, un boulet de canon roule tout seul et ouvre une porte que personne n'avait jamais vue. Derrière, les pierres murmurent un secret qu'elles gardent depuis 1804.",
    "On a mountaintop in the North, the Citadelle has watched over the horizon for two centuries. During a visit, a cannonball rolls all by itself and opens a door no one had ever seen. Behind it, the stones whisper a secret they have kept since 1804.",
    "Sou tèt yon mòn nan Nò, Sitadèl la ap veye orizon an depi de syèk. Pandan yon vizit, yon boulèt kanon woule poukont li e li louvri yon pòt pèsonn pa t janm wè. Dèyè l, wòch yo ap chichote yon sekrè yo kenbe depi 1804."
  ),
  fictionNote: L(
    "La Citadelle Laferrière existe vraiment et ses canons aussi, mais il n'y a ni porte secrète, ni pierres qui parlent, ni Gardienne de pierre : ce sont des inventions de l'histoire.",
    "The Citadelle Laferrière really exists and so do its cannons, but there is no secret door, no talking stones and no Stone Guardian: those are inventions of the story.",
    "Sitadèl Laferyè egziste toutbon e kanon li yo tou, men pa gen pòt sekrè, ni wòch ki pale, ni Gadyen wòch: se envansyon istwa a."
  ),
  ageBands: ["6-8", "9-12"],
  theme: { from: "#17152D", via: "#3A3550", to: "#6950B5", accent: "#E2BC7B", ink: "#F5E7CF" },
  coverScene: "citadel-mountain",
  culture: ["citadelle", "independance", "proverbs"],
  missions: [
    { id: "bell", label: L("Réveiller la cloche du sommet", "Wake the summit bell", "Reveye klòch anwo a"), goal: L("réveiller la cloche endormie au sommet de la forteresse", "wake the sleeping bell at the top of the fortress", "reveye klòch ki t ap dòmi anwo tèt fòterès la") },
    { id: "map", label: L("Réparer la carte des étoiles", "Mend the star map", "Repare kat zetwal yo"), goal: L("réparer la carte des étoiles de la Gardienne de pierre", "mend the Stone Guardian's star map", "repare kat zetwal Gadyen wòch la") },
    { id: "wind", label: L("Retrouver la clé du vent", "Find the key of the wind", "Jwenn kle van an"), goal: L("retrouver la clé du vent cachée dans les murs", "find the key of the wind hidden in the walls", "jwenn kle van an ki kache nan mi yo") },
  ],
  start: "open",
  nodes: [
    {
      id: "open", scene: "citadel-mountain", next: "call",
      text: L(
        "Le chemin monte, monte, monte entre les bananiers et les nuages. Tout en haut de la montagne, près de Milot, se dresse la Citadelle, immense comme un navire de pierre. {hero} marche en tête, et {companion}, {companionKind}, suit en soufflant : « On dirait qu'elle nous regarde… »",
        "The path climbs and climbs and climbs between banana trees and clouds. At the very top of the mountain, near Milot, stands the Citadelle, huge as a ship of stone. {hero} leads the way, and {companion}, {companionKind}, follows, puffing: “It's like it's watching us…”",
        "Chemen an monte, monte, monte ant pye bannann ak nyaj yo. Anwo nèt sou mòn nan, toupre Milo, Sitadèl la kanpe, li gwo tankou yon bato an wòch. {hero} mache devan, e {companion}, {companionKind}, swiv dèyè, l ap soufle: « Ou ta di l ap gade nou… »"
      ),
    },
    {
      id: "call", scene: "citadel-inside", next: "journey",
      text: L(
        "Dans la grande cour, des boulets de canon sont empilés en pyramides. Soudain, l'un d'eux se met à rouler tout seul… et s'arrête contre un mur. Une porte apparaît, dessinée de lumière dorée. Une voix grave et douce résonne : « Je suis la Gardienne de pierre. J'ai besoin d'aide pour {mission}. »",
        "In the great courtyard, cannonballs are stacked in pyramids. Suddenly, one of them starts rolling all by itself… and stops against a wall. A door appears, drawn in golden light. A deep, gentle voice echoes: “I am the Stone Guardian. I need help to {mission}.”",
        "Nan gwo lakou a, boulèt kanon anpile tankou piramid. Toudenkou, youn ladan yo kòmanse woule poukont li… epi li kanpe kont yon mi. Yon pòt parèt, desinen ak limyè an lò. Yon vwa grav e dous sonnen: « Mwen se Gadyen wòch la. Mwen bezwen èd pou {mission}. »"
      ),
    },
    {
      id: "journey", scene: "citadel-inside", next: "c1", lengths: ["medium", "long"],
      text: L(
        "Derrière la porte, les couloirs sentent la pluie et la pierre chaude. Sur les murs, des traces de mains anciennes semblent briller. « Des milliers de personnes ont construit cette forteresse après l'indépendance, dit la Gardienne. Chaque pierre se souvient de leur force. » {hero} pose doucement la main sur le mur : il est tiède, comme vivant.",
        "Behind the door, the corridors smell of rain and warm stone. On the walls, traces of ancient hands seem to shine. “Thousands of people built this fortress after independence,” says the Guardian. “Every stone remembers their strength.” {hero} gently lays a hand on the wall: it is warm, as if alive.",
        "Dèyè pòt la, koridò yo santi lapli ak wòch cho. Sou mi yo, tras ansyen men yo sanble ap klere. « Plizyè milye moun te bati fòterès sa a apre endepandans lan, Gadyen an di. Chak wòch sonje fòs yo. » {hero} poze men l dousman sou mi an: li tyèd, tankou l vivan."
      ),
    },
    {
      id: "c1", scene: "citadel-inside",
      text: L(
        "Le couloir se sépare en deux. Vers le haut, un escalier de nuages grimpe jusqu'aux remparts. Vers le bas, une salle ronde, la Salle des Échos, répète chaque mot mille fois. La Gardienne attend : « Par où commencer, {hero} ? »",
        "The corridor splits in two. Upward, a staircase of clouds climbs to the ramparts. Downward, a round room, the Hall of Echoes, repeats every word a thousand times. The Guardian waits: “Where shall we begin, {hero}?”",
        "Koridò a fè de branch. Anlè, yon eskalye nyaj monte jous sou ranpa yo. Anba, yon sal won, Sal Eko a, repete chak mo mil fwa. Gadyen an ap tann: « Kote pou n kòmanse, {hero}? »"
      ),
      choice: {
        key: "c1",
        prompt: L("Quel chemin choisir ?", "Which way to go?", "Ki chemen pou n pran?"),
        options: [
          { id: "stairs", label: L("L'escalier de nuages", "The staircase of clouds", "Eskalye nyaj la"), next: "c1-stairs" },
          { id: "echoes", label: L("La Salle des Échos", "The Hall of Echoes", "Sal Eko a"), next: "c1-echoes" },
        ],
      },
    },
    {
      id: "c1-stairs", scene: "citadel-summit", next: "place",
      text: L(
        "Marche après marche, {hero} et {companion} traversent les nuages. Sur le rempart, le vent souffle si fort qu'il fait chanter les vieux canons comme des flûtes. Au loin, la mer brille et le palais Sans-Souci dort au pied de la montagne. Une plume d'aigle dorée se pose sur l'épaule de {hero}.",
        "Step after step, {hero} and {companion} cross the clouds. On the rampart, the wind blows so hard it makes the old cannons sing like flutes. In the distance the sea shines, and the Sans-Souci Palace sleeps at the foot of the mountain. A golden eagle feather lands on {hero}'s shoulder.",
        "Mach apre mach, {hero} ak {companion} travèse nyaj yo. Sou ranpa a, van an soufle tèlman fò, li fè vye kanon yo chante tankou flit. Byen lwen, lanmè a ap klere, e palè Sansousi ap dòmi nan pye mòn nan. Yon plim malfini an lò poze sou zepòl {hero}."
      ),
    },
    {
      id: "c1-echoes", scene: "citadel-inside", next: "place",
      text: L(
        "Dans la Salle des Échos, {hero} dit tout bas : « Bonjou ! » Et la salle répond avec des centaines de voix : « Bonjou… bonjou… bonjou… » Ce sont les échos de toutes les visites depuis deux cents ans. Parmi eux, un rire d'enfant, très ancien, laisse tomber une petite bille de verre bleu.",
        "In the Hall of Echoes, {hero} says softly: “Bonjou!” And the hall answers with hundreds of voices: “Bonjou… bonjou… bonjou…” They are the echoes of every visit for two hundred years. Among them, a very old child's laugh drops a little blue glass marble.",
        "Nan Sal Eko a, {hero} di tou ba: « Bonjou! » E sal la reponn ak plizyè santèn vwa: « Bonjou… bonjou… bonjou… » Se eko tout vizit ki fèt depi de san an. Pami yo, yon ri timoun, byen ansyen, kite yon ti mab vè ble tonbe."
      ),
    },
    { id: "place", scene: "mountain-pines", isPlacePage: true, next: "mid", text: L("", "", "") },
    {
      id: "mid", scene: "citadel-summit", next: "c2", lengths: ["long"],
      text: L(
        "De retour à la Citadelle, un brouillard épais avale les couloirs. On ne voit plus rien ! Grâce au pouvoir de {power}, {hero} retrouve le passage, pendant que {companion} compte les pas à voix haute. « Dèyè mòn gen mòn, dit la Gardienne en souriant. Après chaque difficulté en vient une autre… et tu sais les traverser. »",
        "Back at the Citadelle, a thick fog swallows the corridors. You can't see a thing! With the power to {power}, {hero} finds the passage, while {companion} counts the steps out loud. “Dèyè mòn gen mòn,” says the Guardian with a smile. “Beyond the mountains, more mountains… and you know how to cross them.”",
        "Lè yo tounen nan Sitadèl la, yon bwouya epè vale koridò yo. Ou pa wè anyen ankò! Gras ak pouvwa pou {power}, {hero} jwenn pasaj la, pandan {companion} ap konte pa yo byen fò. « Dèyè mòn gen mòn, Gadyen an di, l ap souri. E ou konn travèse yo. »"
      ),
    },
    {
      id: "c2", scene: "citadel-summit",
      text: L(
        "Au cœur de la forteresse, la Gardienne ouvre un coffre de pierre. Il est vide. « Pour réussir la mission, dit-elle, il faut y déposer ce qui mérite d'être protégé pour toujours. » {hero} serre {object} et réfléchit, avec {trait}. Que choisir ?",
        "At the heart of the fortress, the Guardian opens a stone chest. It is empty. “To complete the mission,” she says, “you must place inside what deserves to be protected forever.” {hero} holds {object} tight and thinks, with {trait}. What to choose?",
        "Nan kè fòterès la, Gadyen an louvri yon kòf an wòch. Li vid. « Pou misyon an reyisi, li di, fòk ou mete ladan l sa ki merite pwoteje pou tout tan. » {hero} sere {object} e l ap reflechi, ak {trait}. Kisa pou l chwazi?"
      ),
      choice: {
        key: "c2",
        prompt: L("Que déposer dans le coffre ?", "What goes in the chest?", "Kisa pou mete nan kòf la?"),
        options: [
          { id: "courage", label: L("Le courage des bâtisseurs", "The courage of the builders", "Kouraj moun ki te bati l yo"), next: "end-courage" },
          { id: "dreams", label: L("Les rêves des enfants d'aujourd'hui", "The dreams of today's children", "Rèv timoun jodi a"), next: "end-dreams" },
        ],
      },
    },
    {
      id: "end-courage", scene: "dawn-home", ending: true,
      text: L(
        "{hero} murmure : « Je dépose le courage de ceux qui ont construit ces murs. » Le coffre s'illumine, toutes les pierres se mettent à chanter, et la mission est accomplie. « Ce courage vit aussi en toi », dit la Gardienne avant de redevenir silence. En redescendant la montagne, {hero} se promet de mettre son talent pour {talent} au service des autres.",
        "{hero} whispers: “I place the courage of those who built these walls.” The chest lights up, every stone begins to sing, and the mission is complete. “That courage lives in you too,” says the Guardian before becoming silence again. Walking back down the mountain, {hero} promises to use a gift for {talent} to help others.",
        "{hero} di tou ba: « Mwen mete kouraj moun ki te bati mi sa yo. » Kòf la limen, tout wòch yo kòmanse chante, e misyon an fèt. « Kouraj sa a viv nan ou tou », Gadyen an di anvan l tounen silans ankò. Pandan l ap desann mòn nan, {hero} pwomèt pou l sèvi ak talan li pou {talent} pou ede lòt moun."
      ),
      echoes: {
        "c1:stairs": L("La plume d'aigle dorée, elle, s'envole vers le soleil levant.", "The golden eagle feather flies off toward the rising sun.", "Plim malfini an lò a pran vole al jwenn solèy k ap leve a."),
        "c1:echoes": L("Et dans sa poche, la bille de verre bleu garde un écho de rire.", "And in a pocket, the blue glass marble keeps an echo of laughter.", "E nan pòch li, ti mab vè ble a kenbe yon eko ri."),
      },
    },
    {
      id: "end-dreams", scene: "dawn-home", ending: true,
      text: L(
        "{hero} murmure : « Je dépose les rêves des enfants d'aujourd'hui. » Aussitôt, des centaines de petites lumières jaillissent du coffre et dessinent dans le ciel des écoles, des jardins, des ponts et des fusées. La mission est accomplie ! « Voilà ce que je garderai désormais », dit la Gardienne, émue. Et {hero} repart, prêt à faire grandir son talent pour {talent}.",
        "{hero} whispers: “I place the dreams of today's children.” At once, hundreds of little lights spring from the chest and draw schools, gardens, bridges and rockets across the sky. The mission is complete! “That is what I will guard from now on,” says the Guardian, moved. And {hero} sets off, ready to grow a gift for {talent}.",
        "{hero} di tou ba: « Mwen mete rèv timoun jodi a. » Menm kote a, plizyè santèn ti limyè soti nan kòf la e yo desinen nan syèl la lekòl, jaden, pon ak fize. Misyon an fèt! « Se sa m ap veye depi kounye a », Gadyen an di, kè l kontan. E {hero} pati, pare pou fè talan li pou {talent} grandi."
      ),
      echoes: {
        "c1:stairs": L("Là-haut, la plume d'aigle dorée trace le premier de ces rêves.", "Up above, the golden eagle feather draws the first of those dreams.", "Anwo a, plim malfini an lò a desinen premye rèv sa yo."),
        "c1:echoes": L("Et la Salle des Échos répète joyeusement : « Rêvez… rêvez… rêvez… »", "And the Hall of Echoes joyfully repeats: “Dream… dream… dream…”", "E Sal Eko a repete ak kè kontan: « Reve… reve… reve… »"),
      },
    },
  ],
};
