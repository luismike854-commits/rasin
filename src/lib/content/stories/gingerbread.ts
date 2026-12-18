import { L } from "@/lib/i18n/locales";
import type { StoryDefinition } from "../types";

export const gingerbread: StoryDefinition = {
  slug: "la-gingerbread-qui-poussait-la-nuit",
  collection: "lalin",
  sortOrder: 5,
  title: L("La Gingerbread qui poussait la nuit", "The Gingerbread House That Grew at Night", "Kay Gingerbread ki te grandi lannuit"),
  tagline: L("Chaque nuit, une nouvelle pièce.", "Every night, a new room.", "Chak lannuit, yon nouvo chanm."),
  synopsis: L(
    "Chez Tante Mireille, dans une vieille maison Gingerbread de Pacot, il se passe quelque chose d'étrange : chaque nuit, la maison pousse. Une tourelle ici, un balcon là, un salon où il pleut des notes de musique… Il est temps de découvrir pourquoi.",
    "At Aunt Mireille's, in an old Gingerbread house in Pacot, something strange is happening: every night, the house grows. A turret here, a balcony there, a parlor where musical notes fall like rain… It's time to find out why.",
    "Lakay Tant Mireille, nan yon vye kay Gingerbread nan Pakò, gen yon bagay dwòl k ap pase: chak lannuit, kay la grandi. Yon ti tou isit, yon balkon la, yon salon kote nòt mizik tonbe tankou lapli… Li lè pou n konnen poukisa."
  ),
  fictionNote: L(
    "Les maisons Gingerbread ne poussent pas la nuit ! Mais elles existent vraiment à Port-au-Prince, avec leurs toits pointus, leurs vérandas et leurs dentelles de bois.",
    "Gingerbread houses don't grow at night! But they really exist in Port-au-Prince, with their pointed roofs, verandas and wooden lacework.",
    "Kay Gingerbread pa grandi lannuit! Men yo egziste vre Pòtoprens, ak twati pwenti yo, galri yo ak dantèl bwa yo."
  ),
  ageBands: ["3-5", "6-8", "9-12"],
  theme: { from: "#141433", via: "#36306B", to: "#8C77D1", accent: "#F0D7A6", ink: "#F5E7CF" },
  coverScene: "gingerbread-night",
  culture: ["gingerbread", "krik-krak", "konpa"],
  missions: [
    { id: "why", label: L("Découvrir pourquoi elle pousse", "Find out why it grows", "Dekouvri poukisa l ap grandi"), goal: L("découvrir pourquoi la maison pousse chaque nuit", "find out why the house grows every night", "dekouvri poukisa kay la grandi chak lannuit") },
    { id: "door", label: L("Retrouver la première porte", "Find the first door", "Jwenn premye pòt la"), goal: L("retrouver la toute première porte de la maison", "find the house's very first door", "jwenn premye pòt kay la te genyen an") },
    { id: "moon", label: L("Inviter la Lune", "Invite the Moon", "Envite Lalin"), goal: L("inviter la Lune à prendre le café sur le balcon", "invite the Moon for coffee on the balcony", "envite Lalin vin bwè kafe sou balkon an") },
  ],
  start: "open",
  nodes: [
    {
      id: "open", scene: "gingerbread-night", next: "call",
      text: L(
        "La maison de Tante Mireille ressemble à un gâteau de dentelle : toit pointu, grande véranda, volets bleus et bois découpé comme de la broderie. Le premier soir, {hero} compte les fenêtres : douze. Le lendemain matin, {companion}, {companionKind}, en compte… treize !",
        "Aunt Mireille's house looks like a lace cake: pointed roof, wide veranda, blue shutters and wood cut like embroidery. On the first evening, {hero} counts the windows: twelve. The next morning, {companion}, {companionKind}, counts… thirteen!",
        "Kay Tant Mireille sanble yon gato dantèl: twati pwenti, gwo galri, fenèt ble ak bwa koupe tankou bwodri. Premye swa a, {hero} konte fenèt yo: douz. Nan demen maten, {companion}, {companionKind}, konte… trèz!"
      ),
    },
    {
      id: "call", scene: "gingerbread-growing", next: "journey",
      text: L(
        "Cette nuit, {hero} ne dort pas : il faut surveiller. À minuit, le plancher craque doucement, les murs s'étirent comme un chat qui se réveille, et une tourelle pousse sur le toit, toute neuve. Une voix de bois chaud murmure : « Chut… je grandis. Aide-moi à {mission}, et je te montrerai mes secrets. »",
        "Tonight, {hero} stays awake to keep watch. At midnight, the floor creaks gently, the walls stretch like a cat waking up, and a brand-new turret grows on the roof. A voice of warm wood murmurs: “Shh… I'm growing. Help me {mission}, and I'll show you my secrets.”",
        "Swa sa a, {hero} rete je klè pou veye. A minwi, planche a krake tou dousman, mi yo detire tankou yon chat k ap reveye, e yon ti tou tou nèf pouse sou twati a. Yon vwa bwa cho di tou ba: « Chhh… m ap grandi. Ede m {mission}, m a montre w sekrè m yo. »"
      ),
    },
    {
      id: "journey", scene: "gingerbread-growing", next: "c1", lengths: ["medium", "long"],
      text: L(
        "La maison raconte qu'elle a été construite il y a plus de cent ans, avec de grandes portes pour laisser passer le vent. Elle a vu des mariages, des fêtes, des orages et des enfants qui grandissent. « Chaque souvenir heureux me fait pousser un peu, explique-t-elle. Mais je ne sais plus m'arrêter… »",
        "The house explains that it was built more than a hundred years ago, with tall doors to let the wind through. It has seen weddings, parties, storms and children growing up. “Every happy memory makes me grow a little,” it says. “But I no longer know how to stop…”",
        "Kay la rakonte yo te bati l gen plis pase san an, ak gwo pòt pou van an pase. Li wè maryaj, fèt, move tan ak timoun k ap grandi. « Chak bon souvni fè m grandi yon ti kras, li esplike. Men mwen pa konn kijan pou m kanpe ankò… »"
      ),
    },
    {
      id: "c1", scene: "gingerbread-growing",
      text: L(
        "Deux nouvelles portes sont apparues dans le couloir. L'une mène à la tour de dentelle, si haute qu'elle touche les nuages. L'autre ouvre sur un salon où il pleut… des notes de musique. {companion} tire la manche de {hero} : « On ouvre laquelle ? »",
        "Two new doors have appeared in the hallway. One leads to the lace tower, so tall it touches the clouds. The other opens onto a parlor where it is raining… musical notes. {companion} tugs at {hero}'s sleeve: “Which one shall we open?”",
        "De nouvo pòt parèt nan koridò a. Youn mennen nan tou dantèl la, ki tèlman wo li touche nyaj yo. Lòt la louvri sou yon salon kote l ap fè lapli… nòt mizik. {companion} rale manch {hero}: « Kilès pou n louvri? »"
      ),
      choice: {
        key: "c1",
        prompt: L("Quelle porte ouvrir ?", "Which door to open?", "Ki pòt pou n louvri?"),
        options: [
          { id: "tower", label: L("La tour de dentelle", "The lace tower", "Tou dantèl la"), next: "c1-tower" },
          { id: "rain", label: L("Le salon de pluie musicale", "The musical rain parlor", "Salon lapli mizik la"), next: "c1-rain" },
        ],
      },
    },
    {
      id: "c1-tower", scene: "moon-balcony", next: "place",
      text: L(
        "L'escalier de la tour tourne, tourne et tourne. Tout en haut, un petit balcon donne sur toute la ville endormie, les collines et la mer. La Lune est si proche qu'on pourrait lui dire bonsoir. Elle sourit et laisse tomber un ruban d'argent sur la rambarde.",
        "The tower staircase turns and turns and turns. At the very top, a little balcony looks out over the whole sleeping city, the hills and the sea. The Moon is so close you could say good evening to her. She smiles and drops a silver ribbon on the railing.",
        "Eskalye tou a vire, vire, vire. Anwo nèt, yon ti balkon bay sou tout vil la k ap dòmi, mòn yo ak lanmè a. Lalin tèlman pre, ou ta ka di l bonswa. Li souri e li kite yon riban ajan tonbe sou balistrad la."
      ),
    },
    {
      id: "c1-rain", scene: "gingerbread-rain", next: "place",
      text: L(
        "Dans le salon, les notes tombent du plafond comme une pluie douce : do, ré, mi… Quand elles touchent le sol, elles jouent un air de konpa. {hero} ouvre un parapluie et se met à danser avec {companion}. Une note dorée, plus grosse que les autres, reste dans la main de {hero}.",
        "In the parlor, notes fall from the ceiling like gentle rain: do, re, mi… When they touch the floor, they play a konpa tune. {hero} opens an umbrella and starts dancing with {companion}. One golden note, bigger than the rest, stays in {hero}'s hand.",
        "Nan salon an, nòt yo tonbe soti nan plafon an tankou yon lapli dous: do, re, mi… Lè yo touche atè, yo jwe yon konpa. {hero} louvri yon parapli e li kòmanse danse ak {companion}. Yon nòt an lò, pi gwo pase lòt yo, rete nan men {hero}."
      ),
    },
    { id: "place", scene: "carnival", isPlacePage: true, next: "mid", text: L("", "", "") },
    {
      id: "mid", scene: "gingerbread-growing", next: "c2", lengths: ["long"],
      text: L(
        "Au retour, la maison a poussé si vite qu'elle commence à pencher ! Les volets claquent, les tuiles glissent. Avec le pouvoir de {power}, {hero} aide la maison à retrouver son équilibre, pendant que {companion} rattrape un volet bleu juste avant qu'il ne tombe. Ouf !",
        "On the way back, the house has grown so fast it is starting to lean! Shutters bang, tiles slide. With the power to {power}, {hero} helps the house find its balance, while {companion} catches a blue shutter just before it falls. Phew!",
        "Lè yo tounen, kay la grandi tèlman vit, li kòmanse panche! Fenèt yo ap frape, tòl yo ap glise. Avèk pouvwa pou {power}, {hero} ede kay la jwenn ekilib li, pandan {companion} kenbe yon fenèt ble jis anvan l tonbe. Fyou!"
      ),
    },
    {
      id: "c2", scene: "gingerbread-night",
      text: L(
        "{hero} comprend enfin : la maison est si heureuse qu'elle déborde de joie. Mais si elle continue de pousser, elle risque de s'épuiser. {hero} serre {object} et réfléchit, avec {trait}. Comment aider la maison ?",
        "{hero} finally understands: the house is so happy it is overflowing with joy. But if it keeps growing, it may wear itself out. {hero} holds {object} and thinks, with {trait}. How can the house be helped?",
        "{hero} finalman konprann: kay la tèlman kontan, lajwa ap debòde l. Men si l kontinye grandi, li ka bouke. {hero} sere {object} e l ap reflechi, ak {trait}. Kijan pou n ede kay la?"
      ),
      choice: {
        key: "c2",
        prompt: L("Que proposer à la maison ?", "What should we suggest to the house?", "Kisa pou n pwopoze kay la?"),
        options: [
          { id: "garden", label: L("Planter un jardin sur le toit", "Plant a garden on the roof", "Plante yon jaden sou twati a"), next: "end-garden" },
          { id: "rest", label: L("Lui raconter un conte pour dormir", "Tell it a bedtime tale", "Rakonte l yon kont pou l dòmi"), next: "end-rest" },
        ],
      },
    },
    {
      id: "end-garden", scene: "dawn-home", ending: true,
      text: L(
        "« Et si ta joie poussait en fleurs plutôt qu'en pièces ? » propose {hero}. Ensemble, ils plantent un jardin sur le toit : bougainvilliers, hibiscus, un petit citronnier. La maison soupire de bonheur et cesse de grandir. La mission est réussie ! Au matin, Tante Mireille découvre le toit fleuri et applaudit. Et {hero} se dit qu'un talent pour {talent}, ça peut aussi faire fleurir les maisons.",
        "“What if your joy grew as flowers instead of rooms?” {hero} suggests. Together they plant a garden on the roof: bougainvillea, hibiscus, a little lemon tree. The house sighs with happiness and stops growing. The mission is a success! In the morning, Aunt Mireille discovers the flowering roof and claps her hands. And {hero} thinks that a gift for {talent} can make houses bloom too.",
        "« E si lajwa w te pouse an flè olye an chanm? » {hero} pwopoze. Ansanm, yo plante yon jaden sou twati a: bougenvil, ibiskis, yon ti pye sitwon. Kay la soupire ak kè kontan e li sispann grandi. Misyon an reyisi! Nan maten, Tant Mireille dekouvri twati a plen flè e li bat bravo. E {hero} panse yon talan pou {talent} ka fè kay fleri tou."
      ),
      echoes: {
        "c1:tower": L("Le ruban d'argent de la Lune flotte au-dessus du jardin comme un drapeau.", "The Moon's silver ribbon flutters above the garden like a flag.", "Riban ajan Lalin nan ap flote anwo jaden an tankou yon drapo."),
        "c1:rain": L("Et la note dorée, plantée parmi les fleurs, fredonne un petit konpa.", "And the golden note, planted among the flowers, hums a little konpa.", "E nòt an lò a, plante nan mitan flè yo, ap chantonnen yon ti konpa."),
      },
    },
    {
      id: "end-rest", scene: "dawn-home", ending: true,
      text: L(
        "« Krik ? » demande {hero}. « Krak ! » répond la maison en grinçant doucement. {hero} raconte un conte, et la maison s'endort pour la première fois depuis cent ans, toutes fenêtres closes, comme un chat roulé en boule. La mission est réussie. Depuis, elle ne pousse plus qu'une seule pièce par an : la chambre des rêves de {hero}, qui avait un si beau talent pour {talent}.",
        "“Krik?” asks {hero}. “Krak!” answers the house with a soft creak. {hero} tells a tale, and the house falls asleep for the first time in a hundred years, every window closed, like a cat curled into a ball. The mission is a success. Since then, it grows only one room a year: the dream room of {hero}, who had such a fine gift for {talent}.",
        "« Krik? » {hero} mande. « Krak! » kay la reponn, l ap krake tou dousman. {hero} rakonte yon kont, e kay la dòmi pou premye fwa depi san an, tout fenèt fèmen, tankou yon chat ki woule kò l. Misyon an reyisi. Depi lè sa a, li pouse yon sèl chanm chak ane: chanm rèv {hero}, ki te gen yon si bèl talan pou {talent}."
      ),
      echoes: {
        "c1:tower": L("Tout en haut de la tour, la Lune veille sur son sommeil.", "At the top of the tower, the Moon watches over its sleep.", "Anwo nèt nan tou a, Lalin ap veye dòmi l."),
        "c1:rain": L("Dans le salon, la pluie de notes joue maintenant une berceuse.", "In the parlor, the rain of notes now plays a lullaby.", "Nan salon an, lapli nòt yo ap jwe yon chante dodo kounye a."),
      },
    },
  ],
};
