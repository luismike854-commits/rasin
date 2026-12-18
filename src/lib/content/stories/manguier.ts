import { L } from "@/lib/i18n/locales";
import type { StoryDefinition } from "../types";

export const manguier: StoryDefinition = {
  slug: "le-manguier-aux-mille-souvenirs",
  collection: "lakay",
  sortOrder: 3,
  title: L("Le Manguier aux mille souvenirs", "The Mango Tree of a Thousand Memories", "Pye mango ak mil souvni an"),
  tagline: L("Krik ? Krak ! Chaque mangue garde un souvenir.", "Krik? Krak! Every mango holds a memory.", "Krik? Krak! Chak mango kenbe yon souvni."),
  synopsis: L(
    "Dans le lakou de Grann, le vieux manguier a vu grandir toute la famille. Un soir de veillée, quand Grann lance « Krik ? », ses mangues s'allument une à une : chacune contient un souvenir. Mais l'un d'eux s'est perdu…",
    "In Grann's lakou, the old mango tree has watched the whole family grow up. One storytelling evening, when Grann calls out “Krik?”, its mangoes light up one by one: each holds a memory. But one of them has gone missing…",
    "Nan lakou Grann, vye pye mango a wè tout fanmi an grandi. Yon swa kont, lè Grann di « Krik? », mango yo limen youn apre lòt: chak mango gen yon souvni ladan l. Men youn ladan yo pèdi…"
  ),
  fictionNote: L(
    "Les manguiers ne gardent pas les souvenirs dans leurs fruits, sauf dans cette histoire ! Mais le lakou, les veillées de contes qui commencent par « Krik ? Krak ! » et la mangue Francis sont bien réels.",
    "Mango trees don't keep memories in their fruit, except in this story! But the lakou, storytelling evenings that begin with “Krik? Krak!” and the Francis mango are all real.",
    "Pye mango pa kenbe souvni nan fwi yo, sof nan istwa sa a! Men lakou a, sware kont ki kòmanse ak « Krik? Krak! » ak mango Fransik se bagay ki vre."
  ),
  ageBands: ["3-5", "6-8", "9-12"],
  theme: { from: "#1F2A22", via: "#3E6B3F", to: "#E2BC7B", accent: "#F0A13A", ink: "#F5E7CF" },
  coverScene: "mango-tree",
  culture: ["lakou", "mango", "krik-krak", "proverbs"],
  missions: [
    { id: "song", label: L("Retrouver la chanson de Grann", "Find Grann's song", "Jwenn chante Grann nan"), goal: L("retrouver la chanson d'enfance que Grann a oubliée", "find the childhood song Grann has forgotten", "jwenn chante Grann te konn chante lè l te piti a") },
    { id: "seed", label: L("Planter pour demain", "Plant for tomorrow", "Plante pou demen"), goal: L("planter une graine pour les enfants de demain", "plant a seed for the children of tomorrow", "plante yon grenn pou timoun demen yo") },
    { id: "branches", label: L("Réconcilier deux branches", "Reconcile two branches", "Rekonsilye de branch"), goal: L("réconcilier deux grandes branches qui ne se parlent plus", "reconcile two great branches that no longer speak to each other", "fè de gwo branch ki pa pale ankò rekonsilye") },
  ],
  start: "open",
  nodes: [
    {
      id: "open", scene: "lakou-night", next: "call",
      text: L(
        "Le soir tombe sur le lakou. Les cousins s'assoient sur des chaises basses, les voisins approchent, et Grann allume une lampe. « Krik ? » demande-t-elle. « Krak ! » répondent tous les enfants, {hero} plus fort que les autres. À ses pieds, {companion}, {companionKind}, ouvre grand les yeux.",
        "Evening falls over the lakou. The cousins sit on low chairs, the neighbors draw near, and Grann lights a lamp. “Krik?” she asks. “Krak!” answer all the children, {hero} louder than anyone. Nearby, {companion}, {companionKind}, opens wide eyes.",
        "Aswè ap tonbe sou lakou a. Kouzen yo chita sou ti chèz ba, vwazen yo pwoche, e Grann limen yon lanp. « Krik? » li mande. « Krak! » tout timoun yo reponn, {hero} pi fò pase tout moun. Bò kote l, {companion}, {companionKind}, louvri je l byen gwo."
      ),
    },
    {
      id: "call", scene: "mango-tree", next: "journey",
      text: L(
        "Alors le vieux manguier frissonne. Une à une, ses mangues s'allument comme des lanternes. Dans chacune, on voit une image : un mariage, un premier pas, une fête de Noël. Une voix de feuilles chuchote : « Je suis le gardien des souvenirs. Aide-moi à {mission}. » Grann sourit, comme si elle avait toujours su.",
        "Then the old mango tree shivers. One by one, its mangoes light up like lanterns. In each one, a picture appears: a wedding, a first step, a Christmas party. A voice of leaves whispers: “I am the keeper of memories. Help me {mission}.” Grann smiles, as if she had always known.",
        "Lè sa a, vye pye mango a tranble. Youn apre lòt, mango li yo limen tankou lantèn. Nan chak mango, gen yon imaj: yon maryaj, yon premye pa, yon fèt Nwèl. Yon vwa fèy di tou ba: « Mwen se gadyen souvni yo. Ede m {mission}. » Grann souri, kòmsi li te toujou konnen."
      ),
    },
    {
      id: "journey", scene: "mango-memories", next: "c1", lengths: ["medium", "long"],
      text: L(
        "{hero} touche une mangue dorée et se retrouve… dedans ! Voilà Grann, petite fille, qui court pieds nus dans ce même lakou. Voilà Papa qui apprend à faire un cerf-volant. Les souvenirs sentent le café, le pain chaud et la pluie sur la terre. « Tout le monde est là », souffle {companion}, émerveillé.",
        "{hero} touches a golden mango and ends up… inside it! There is Grann as a little girl, running barefoot in this very lakou. There is Papa learning to make a kite. The memories smell of coffee, warm bread and rain on the earth. “Everyone is here,” breathes {companion}, amazed.",
        "{hero} manyen yon mango an lò epi li twouve l… anndan l! Men Grann, ti fi, k ap kouri pye atè nan menm lakou sa a. Men Papa k ap aprann fè yon kap. Souvni yo santi kafe, pen cho ak lapli sou tè a. « Tout moun la », {companion} di tou ba, sezi."
      ),
    },
    {
      id: "c1", scene: "mango-tree",
      text: L(
        "Mais le souvenir le plus important n'est pas là. « Il peut être tout en haut, dans la plus haute branche, dit le manguier. Ou tout en bas, dans mes racines, là où dorment les plus vieilles histoires. » {hero} lève les yeux, puis regarde le sol.",
        "But the most important memory is not there. “It may be at the very top, in the highest branch,” says the mango tree. “Or deep below, in my roots, where the oldest stories sleep.” {hero} looks up, then down at the ground.",
        "Men souvni ki pi enpòtan an pa la. « Li ka anwo nèt, nan pi wo branch lan, pye mango a di. Oswa anba nèt, nan rasin mwen, kote pi ansyen istwa yo ap dòmi. » {hero} leve je l gade anlè, epi l gade atè."
      ),
      choice: {
        key: "c1",
        prompt: L("Où chercher ?", "Where to look?", "Ki kote pou n chèche?"),
        options: [
          { id: "top", label: L("Grimper tout en haut", "Climb to the top", "Monte anwo nèt"), next: "c1-top" },
          { id: "roots", label: L("Suivre les racines", "Follow the roots", "Swiv rasin yo"), next: "c1-roots" },
        ],
      },
    },
    {
      id: "c1-top", scene: "mango-tree", next: "place",
      text: L(
        "{hero} grimpe de branche en branche, aidé par {companion}. Tout en haut, on voit tout le quartier, les toits de tôle qui brillent sous la Lune et les montagnes au loin. Un nid de colibri y est caché. Dedans, au lieu d'un œuf, il y a une note de musique endormie.",
        "{hero} climbs from branch to branch, helped by {companion}. At the very top, you can see the whole neighborhood, the tin roofs shining under the Moon and the mountains far away. A hummingbird nest is hidden there. Inside, instead of an egg, lies a sleeping musical note.",
        "{hero} monte de branch an branch, {companion} ede l. Anwo nèt, ou wè tout katye a, twati tòl yo k ap klere anba Lalin, ak mòn yo byen lwen. Gen yon nich kolibri ki kache la. Ladan l, olye yon ze, gen yon nòt mizik k ap dòmi."
      ),
    },
    {
      id: "c1-roots", scene: "mango-roots", next: "place",
      text: L(
        "{hero} se glisse entre les racines, qui s'écartent comme des portes. Sous la terre, c'est une bibliothèque de racines : chaque racine raconte une histoire de Bouki et de Ti Malis. Tout au fond, une petite boîte en bois sculpté attend, toute chaude.",
        "{hero} slips between the roots, which part like doors. Under the earth is a library of roots: each root tells a tale of Bouki and Ti Malis. At the very bottom, a small carved wooden box is waiting, still warm.",
        "{hero} glise ant rasin yo, ki louvri tankou pòt. Anba tè a, se yon bibliyotèk rasin: chak rasin rakonte yon kont Bouki ak Ti Malis. Anba nèt, yon ti bwat an bwa ki byen fouye ap tann, li tou cho."
      ),
    },
    { id: "place", scene: "lake-flamingos", isPlacePage: true, next: "mid", text: L("", "", "") },
    {
      id: "mid", scene: "lakou-night", next: "c2", lengths: ["long"],
      text: L(
        "De retour au lakou, un grand vent se lève et secoue le manguier. Les mangues-souvenirs menacent de tomber ! Avec le pouvoir de {power}, {hero} calme l'arbre, et toute la famille accourt pour tenir les branches. « Men anpil, chay pa lou ! » rit Grann. Avec beaucoup de mains, la charge n'est pas lourde.",
        "Back in the lakou, a great wind rises and shakes the mango tree. The memory-mangoes are about to fall! With the power to {power}, {hero} calms the tree, and the whole family runs to hold the branches. “Men anpil, chay pa lou!” laughs Grann. Many hands make the load light.",
        "Lè yo tounen nan lakou a, yon gwo van leve e li souke pye mango a. Mango souvni yo prèt pou tonbe! Avèk pouvwa pou {power}, {hero} kalme pyebwa a, e tout fanmi an kouri vin kenbe branch yo. « Men anpil, chay pa lou! » Grann di, l ap ri."
      ),
    },
    {
      id: "c2", scene: "mango-memories",
      text: L(
        "Le souvenir perdu brille enfin dans les mains de {hero}, posé sur {object}. Le manguier murmure : « C'est le cœur de la mission. Maintenant, à toi de décider. » Avec {trait}, {hero} réfléchit : que faire de ce trésor ?",
        "The lost memory finally glows in {hero}'s hands, resting on {object}. The mango tree murmurs: “This is the heart of the mission. Now it's your turn to decide.” With {trait}, {hero} wonders: what should be done with this treasure?",
        "Souvni ki te pèdi a klere finalman nan men {hero}, poze sou {object}. Pye mango a di tou ba: « Se kè misyon an sa. Kounye a, se ou ki pou deside. » Ak {trait}, {hero} ap reflechi: kisa pou l fè ak trezò sa a?"
      ),
      choice: {
        key: "c2",
        prompt: L("Que faire du souvenir ?", "What to do with the memory?", "Kisa pou n fè ak souvni a?"),
        options: [
          { id: "share", label: L("Le partager avec tout le lakou", "Share it with the whole lakou", "Pataje l ak tout lakou a"), next: "end-share" },
          { id: "plant", label: L("Le planter au pied de l'arbre", "Plant it at the foot of the tree", "Plante l nan pye pyebwa a"), next: "end-plant" },
        ],
      },
    },
    {
      id: "end-share", scene: "dawn-home", ending: true,
      text: L(
        "{hero} lève le souvenir bien haut. Il éclate en mille étincelles qui se posent sur chaque personne du lakou. Grann ferme les yeux et se met à chanter une vieille chanson de son enfance ; les cousins dansent, les voisins tapent dans leurs mains. La mission est réussie. Ce soir-là, {hero} offre à tous son talent pour {talent}, et le manguier sourit de toutes ses feuilles.",
        "{hero} holds the memory up high. It bursts into a thousand sparks that land on everyone in the lakou. Grann closes her eyes and begins to sing an old song from her childhood; the cousins dance, the neighbors clap. The mission is a success. That evening, {hero} shares a gift for {talent} with everyone, and the mango tree smiles with all its leaves.",
        "{hero} leve souvni a byen wo. Li eklate an mil etensèl ki poze sou chak moun nan lakou a. Grann fèmen je l e li kòmanse chante yon vye chante depi lè l te piti; kouzen yo danse, vwazen yo bat bravo. Misyon an reyisi. Aswè sa a, {hero} pataje talan li pou {talent} ak tout moun, e pye mango a souri ak tout fèy li."
      ),
      echoes: {
        "c1:top": L("Là-haut, la note de musique s'est réveillée : elle chante avec eux.", "Up above, the musical note has woken up: it sings along with them.", "Anwo a, nòt mizik la leve: l ap chante avèk yo."),
        "c1:roots": L("Et la petite boîte sculptée garde désormais un conte de plus.", "And the little carved box now keeps one more tale.", "E ti bwat fouye a kenbe yon kont anplis kounye a."),
      },
    },
    {
      id: "end-plant", scene: "dawn-home", ending: true,
      text: L(
        "{hero} creuse un petit trou au pied du manguier et y plante le souvenir, avec {object}. Au matin, une jeune pousse est sortie de terre, couverte de rosée dorée. « Piti piti zwazo fè nich li », dit Grann : petit à petit, l'oiseau fait son nid. La mission est réussie, et un jour, cet arbre racontera l'histoire de {hero}, qui avait un si beau talent pour {talent}.",
        "{hero} digs a little hole at the foot of the mango tree and plants the memory there, together with {object}. In the morning, a young shoot has sprouted, covered in golden dew. “Piti piti zwazo fè nich li,” says Grann: little by little, the bird builds its nest. The mission is a success, and one day this tree will tell the story of {hero}, who had such a fine gift for {talent}.",
        "{hero} fouye yon ti twou nan pye mango a e li plante souvni a ladan l, ansanm ak {object}. Nan maten, yon ti plant soti nan tè a, kouvri ak lawouze an lò. « Piti piti zwazo fè nich li », Grann di. Misyon an reyisi, e yon jou, pyebwa sa a ap rakonte istwa {hero}, ki te gen yon si bèl talan pou {talent}."
      ),
      echoes: {
        "c1:top": L("La note de musique du nid vient se poser sur la pousse, comme une fleur.", "The musical note from the nest settles on the shoot like a flower.", "Nòt mizik nich la vin poze sou ti plant lan tankou yon flè."),
        "c1:roots": L("Sous la terre, les racines-conteuses accueillent la nouvelle venue.", "Underground, the storytelling roots welcome the newcomer.", "Anba tè a, rasin kontè yo resevwa nouvo ti plant lan."),
      },
    },
  ],
};
