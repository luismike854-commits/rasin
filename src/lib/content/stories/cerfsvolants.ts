import { L } from "@/lib/i18n/locales";
import type { StoryDefinition } from "../types";

export const cerfsvolants: StoryDefinition = {
  slug: "la-grande-course-des-cerfs-volants",
  collection: "te",
  sortOrder: 7,
  title: L("La Grande Course des cerfs-volants", "The Great Kite Race", "Gran kous kap la"),
  tagline: L("Un petit vent farceur a volé tous les cerfs-volants.", "A little trickster wind has stolen every kite.", "Yon ti van malen vòlè tout kap yo."),
  synopsis: L(
    "Le matin de Pâques, sur les mornes du massif de la Selle, c'est la Grande Course des cerfs-volants. Mais Ti Toubiyon, un petit vent farceur, vole tous les kap du village ! La ficelle bien en main, le héros de ton histoire s'envole à sa poursuite, au-dessus des pins, des cascades et des sommets.",
    "On Easter morning, in the hills of the Massif de la Selle, it's the Great Kite Race. But Ti Toubiyon, a little trickster wind, steals every kite in the village! String in hand, the hero of your story takes off in pursuit, over pine forests, waterfalls and peaks.",
    "Maten Pak la, sou mòn Masif La Sèl, se Gran Kous Kap la. Men Ti Toubiyon, yon ti van malen, vòlè tout kap nan bouk la! Fil la byen kenbe nan men, ewo istwa w la pran vole dèyè l, anwo forè pen, kaskad ak tèt mòn."
  ),
  fictionNote: L(
    "Les cerfs-volants ne soulèvent pas les enfants, et Ti Toubiyon n'existe que dans cette histoire. Mais les kap de Pâques, Bassin Bleu, le pic la Selle et le proverbe « Men anpil, chay pa lou » sont bien réels.",
    "Kites don't lift children into the air, and Ti Toubiyon exists only in this story. But Easter kites, Bassin Bleu, Pic la Selle and the proverb “Men anpil, chay pa lou” are all real.",
    "Kap pa leve timoun nan lè, e Ti Toubiyon egziste sèlman nan istwa sa a. Men kap Pak yo, Basen Ble, Pik La Sèl ak pwovèb « Men anpil, chay pa lou » se bagay ki vre."
  ),
  ageBands: ["6-8", "9-12"],
  theme: { from: "#17152D", via: "#33716F", to: "#E0875E", accent: "#E2BC7B", ink: "#F5E7CF" },
  coverScene: "mountain-pines",
  culture: ["kites", "massif-selle", "bassin-bleu", "proverbs"],
  missions: [
    { id: "kites", label: L("Rattraper les cerfs-volants volés", "Catch the stolen kites", "Rekipere kap yo vòlè yo"), goal: L("rattraper tous les cerfs-volants volés", "catch every stolen kite", "rekipere tout kap yo vòlè yo") },
    { id: "race", label: L("Finir la course avant la nuit", "Finish the race before nightfall", "Fini kous la anvan lannwit"), goal: L("franchir la ligne d'arrivée avant le coucher du soleil", "cross the finish line before sunset", "travèse liy arive a anvan solèy kouche") },
    { id: "friend", label: L("Sauver le cerf-volant de Ti Pòl", "Rescue Ti Pòl's kite", "Sove kap Ti Pòl"), goal: L("sauver le cerf-volant de Ti Pòl, le plus petit coureur du village", "rescue the kite of Ti Pòl, the youngest racer in the village", "sove kap Ti Pòl, pi piti kourè nan bouk la") },
  ],
  start: "open",
  nodes: [
    {
      id: "open", scene: "mountain-pines", next: "call",
      text: L(
        "Le matin de Pâques, sur les pentes du massif de la Selle, tout le village est monté sur la grande crête. Aujourd'hui, c'est la Grande Course des kap ! {hero} serre la ficelle d'un cerf-volant fabriqué de ses propres mains, avec des baguettes de bambou et du papier couleur de feu. À côté, {companion}, {companionKind}, ne tient plus en place : « Cette année, on vole plus haut que les nuages ! »",
        "On Easter morning, on the slopes of the Massif de la Selle, the whole village has climbed up to the great ridge. Today is the Great Kite Race! {hero} grips the string of a homemade kite, built with bamboo sticks and fire-colored paper. Nearby, {companion}, {companionKind}, can't keep still: “This year, we fly higher than the clouds!”",
        "Maten Pak la, sou pant Mòn La Sèl, tout bouk la monte sou gwo do mòn nan. Jodi a, se Gran Kous Kap la! {hero} sere fil yon kap li fè ak pwòp men l, ak ti baton banbou ak papye koulè dife. Bò kote l, {companion}, {companionKind}, pa ka rete an plas: « Ane sa a, n ap vole pi wo pase nyaj yo! »"
      ),
    },
    {
      id: "call", scene: "kite-race", pose: "move", next: "journey",
      text: L(
        "« Twa… de… en… LAGE ! » Cent cerfs-volants bondissent dans le ciel bleu. Soudain, le vent se met à siffler. Un tourbillon de poussière dévale la montagne en ricanant : c'est Ti Toubiyon, le petit vent farceur ! D'un seul souffle, il arrache les cerfs-volants des enfants et les emporte vers les sommets. Il ne reste qu'un fil, tendu à craquer : celui de {hero}. Le vent tire si fort que les pieds de {hero} quittent le sol ! Une seule mission maintenant : {mission}.",
        "“Three… two… one… LET GO!” A hundred kites leap into the blue sky. Suddenly, the wind starts to whistle. A whirl of dust races down the mountain, cackling: it's Ti Toubiyon, the little trickster wind! In a single gust, he snatches the children's kites and carries them off toward the peaks. Only one string is left, pulled tight as a drum: {hero}'s. The wind tugs so hard that {hero}'s feet leave the ground! Now there is only one mission: to {mission}.",
        "« Twa… de… en… LAGE! » San kap pran vole nan syèl ble a. Toudenkou, van an kòmanse sifle. Yon toubiyon pousyè desann mòn nan, l ap ri: se Ti Toubiyon, ti van malen an! Ak yon sèl souf, li rache kap timoun yo e li pote yo ale bò tèt mòn yo. Se yon sèl fil ki rete, rèd tankou po tanbou: fil {hero}. Van an rale tèlman fò, pye {hero} kite tè a! Kounye a, gen yon sèl misyon: {mission}."
      ),
    },
    {
      id: "journey", scene: "whirlwind", pose: "move", next: "c1", lengths: ["medium", "long"],
      text: L(
        "Les deux mains serrées sur la ficelle, {hero} file au-dessus des forêts de pins. {companion} s'accroche à la queue du cerf-volant. Ils frôlent la cime des arbres, plongent entre deux rochers, remontent en flèche ! Devant eux, Ti Toubiyon zigzague comme une toupie folle, et les cerfs-volants volés tournoient dans son ventre de poussière. Avec le pouvoir de {power}, {hero} gagne du terrain, mètre après mètre.",
        "Both hands clenched on the string, {hero} zooms over the pine forests. {companion} clings to the kite's tail. They skim the treetops, dive between two rocks, shoot back up like an arrow! Ahead, Ti Toubiyon zigzags like a crazy spinning top, and the stolen kites swirl inside his dusty belly. With the power to {power}, {hero} catches up, meter by meter.",
        "De men sere sou fil la, {hero} ap file anwo forè pen yo. {companion} kenbe ke kap la fò. Yo fwote tèt pyebwa yo, yo plonje ant de wòch, yo remonte tankou yon flèch! Devan yo, Ti Toubiyon ap zigzag tankou yon topi fou, e kap yo vòlè yo ap vire nan vant pousyè li. Avèk pouvwa pou {power}, {hero} ap rapwoche, mèt apre mèt."
      ),
    },
    {
      id: "c1", scene: "whirlwind",
      text: L(
        "Tout à coup, Ti Toubiyon se coupe en deux ! Un tourbillon plonge vers les cascades de Bassin Bleu, l'autre monte vers le pic la Selle, le plus haut sommet d'Haïti. « Les cerfs-volants sont partagés entre les deux ! » crie {companion}. Il faut choisir, et vite.",
        "All of a sudden, Ti Toubiyon splits in two! One whirlwind dives toward the waterfalls of Bassin Bleu, the other climbs toward Pic la Selle, the highest peak in Haiti. “The kites are split between them!” shouts {companion}. A choice must be made, and fast.",
        "Toudenkou, Ti Toubiyon fann an de! Yon toubiyon plonje desann bò kaskad Basen Ble, lòt la monte bò Pik La Sèl, pi wo tèt mòn Ayiti. « Kap yo separe ant yo de a! » {companion} rele. Fò n chwazi, e vit."
      ),
      choice: {
        key: "c1",
        prompt: L("Quel tourbillon poursuivre ?", "Which whirlwind to chase?", "Ki toubiyon pou n kouri dèyè?"),
        options: [
          { id: "falls", label: L("Plonger vers Bassin Bleu", "Dive toward Bassin Bleu", "Plonje bò Basen Ble"), next: "c1-falls" },
          { id: "peak", label: L("Monter vers le pic la Selle", "Climb toward Pic la Selle", "Monte bò Pik La Sèl"), next: "c1-peak" },
        ],
      },
    },
    {
      id: "c1-falls", scene: "waterfall", pose: "move", next: "place",
      text: L(
        "Le tourbillon aspire l'eau de la cascade en une colonne qui tourne, tourne ! {hero} se pose sur un rocher, saute au suivant, puis à un autre… et traverse le rideau d'eau d'un bond, sans lâcher la ficelle. De l'autre côté, coincés derrière la chute, une dizaine de cerfs-volants attendent. {hero} les ramasse, les cheveux pleins d'eau et le cœur battant. « Maintenant, les autres ! » rit {companion}.",
        "The whirlwind sucks up the waterfall into a spinning, spinning column! {hero} lands on a rock, leaps to the next, then another… and bursts through the curtain of water in one jump, without letting go of the string. On the other side, stuck behind the falls, a dozen kites are waiting. {hero} gathers them up, hair dripping and heart pounding. “Now the others!” laughs {companion}.",
        "Toubiyon an souse dlo kaskad la, li fè l tounen yon kolòn k ap vire, vire! {hero} poze sou yon wòch, li sote sou lòt la, epi sou yon lòt… e li travèse rido dlo a ak yon sèl so, san l pa lage fil la. Lòt bò a, bloke dèyè kaskad la, gen yon dizèn kap k ap tann. {hero} ranmase yo, cheve l plen dlo, kè l ap bat fò. « Kounye a, lòt yo! » {companion} ri."
      ),
    },
    {
      id: "c1-peak", scene: "mountain-pines", pose: "move", next: "place",
      text: L(
        "Plus on monte, plus l'air devient froid. Le tourbillon file entre les pins, arrache des aiguilles, fait craquer les branches. {hero} grimpe de rocher en rocher, si haut que les nuages passent en dessous. Tout en haut, accrochés aux plus grands pins, une dizaine de cerfs-volants battent au vent comme des drapeaux. {hero} les décroche un à un, pendant que {companion} fait le guet.",
        "The higher they go, the colder the air. The whirlwind whips between the pines, tearing off needles, cracking branches. {hero} climbs from rock to rock, so high that the clouds drift below. At the very top, caught on the tallest pines, a dozen kites flap in the wind like flags. {hero} unhooks them one by one, while {companion} keeps watch.",
        "Plis yo monte, plis lè a vin fre. Toubiyon an ap file ant pye pen yo, li rache fèy, li fè branch yo krake. {hero} ap grenpe sou wòch apre wòch, tèlman wo, nyaj yo pase anba yo. Anlè nèt, kwoke nan pi gwo pye pen yo, gen yon dizèn kap k ap bat nan van an tankou drapo. {hero} dekwoke yo youn apre lòt, pandan {companion} ap veye."
      ),
    },
    { id: "place", scene: "waterfall", isPlacePage: true, next: "mid", text: L("", "", "") },
    {
      id: "mid", scene: "kite-race", next: "c2", lengths: ["long"],
      text: L(
        "Soudain, le vent tombe. Ti Toubiyon s'arrête, tout petit, et une fine pluie se met à tomber : il pleure ! « Personne ne joue jamais avec moi. Dès que j'arrive, tout le monde se cache. » Avec {trait}, {hero} comprend : le petit vent ne voulait pas voler les cerfs-volants. Il voulait seulement jouer. « Dèyè mòn gen mòn », murmure {companion} : derrière les montagnes, il y a d'autres montagnes… et parfois, un ami.",
        "Suddenly, the wind drops. Ti Toubiyon stops, very small, and a fine rain begins to fall: he's crying! “Nobody ever plays with me. As soon as I arrive, everyone hides.” With {trait}, {hero} understands: the little wind didn't want to steal the kites. He only wanted to play. “Dèyè mòn gen mòn,” whispers {companion}: beyond the mountains, there are more mountains… and sometimes, a friend.",
        "Toudenkou, van an tonbe. Ti Toubiyon kanpe, li vin tou piti, e yon ti lapli fen kòmanse tonbe: l ap kriye! « Pèsonn pa janm jwe avè m. Depi m rive, tout moun al kache. » Ak {trait}, {hero} konprann: ti van an pa t vle vòlè kap yo. Li te vle jwe sèlman. « Dèyè mòn gen mòn », {companion} di tou ba: dèyè chak mòn gen lòt mòn… e pafwa, yon zanmi."
      ),
    },
    {
      id: "c2", scene: "kite-race",
      text: L(
        "Au loin, sur la crête, le village attend la fin de la course, et le soleil commence à descendre. {hero} sort {object} et regarde Ti Toubiyon, qui tourne en rond, tout penaud. Une idée arrive, puis une autre. Comment finir cette course ?",
        "Far away, on the ridge, the village is waiting for the race to end, and the sun is starting to sink. {hero} takes out {object} and looks at Ti Toubiyon, who is spinning in circles, very sorry. One idea comes, then another. How should this race end?",
        "Byen lwen, sou do mòn nan, bouk la ap tann kous la fini, e solèy la kòmanse desann. {hero} soti {object} e li gade Ti Toubiyon k ap vire an won, tou wont. Yon lide vini, apre yon lòt. Ki jan pou kous sa a fini?"
      ),
      choice: {
        key: "c2",
        prompt: L("Que proposer à Ti Toubiyon ?", "What to offer Ti Toubiyon?", "Kisa pou n pwopoze Ti Toubiyon?"),
        options: [
          { id: "race", label: L("Une course jusqu'à la crête", "A race to the ridge", "Yon kous jis sou do mòn nan"), next: "end-race" },
          { id: "team", label: L("Porter tous les cerfs-volants ensemble", "Carry all the kites together", "Pote tout kap yo ansanm"), next: "end-team" },
        ],
      },
    },
    {
      id: "end-race", scene: "mountain-pines", pose: "move", ending: true,
      text: L(
        "« Le premier à la crête a gagné ! » Ti Toubiyon rugit de joie et s'élance. {hero} court, saute, vole au bout de la ficelle, {companion} juste derrière. Ils dévalent les pentes, sautent par-dessus les ravines, coupent à travers les champs… et franchissent la ligne exactement en même temps ! Tout le village applaudit. Ti Toubiyon, ravi, rend chaque cerf-volant à son enfant, et la mission est réussie. Depuis ce jour, à Pâques, il y a toujours une place dans la course pour un petit vent farceur.",
        "“First one to the ridge wins!” Ti Toubiyon roars with joy and takes off. {hero} runs, jumps, flies at the end of the string, {companion} right behind. They race down the slopes, leap over ravines, cut across the fields… and cross the line at exactly the same time! The whole village cheers. Ti Toubiyon, delighted, gives every kite back to its child, and the mission is a success. Since that day, at Easter, there is always a place in the race for a little trickster wind.",
        "« Premye ki rive sou do mòn nan genyen! » Ti Toubiyon gwonde ak kè kontan e li pran devan. {hero} kouri, sote, vole nan bout fil la, {companion} jis dèyè. Yo desann pant yo, yo sote ravin yo, yo travèse jaden yo… e yo travèse liy lan egzakteman an menm tan! Tout bouk la bat bravo. Ti Toubiyon, kè l kontan, remèt chak timoun kap pa l, e misyon an reyisi. Depi jou sa a, nan Pak, toujou gen plas nan kous la pou yon ti van malen."
      ),
      echoes: {
        "c1:falls": L("Les cerfs-volants de Bassin Bleu sentent encore l'eau fraîche de la cascade.", "The kites from Bassin Bleu still smell of the cool waterfall.", "Kap ki soti Basen Ble yo gen sant dlo fre kaskad la toujou."),
        "c1:peak": L("Et ceux du pic la Selle gardent quelques aiguilles de pin dans leurs queues.", "And the ones from Pic la Selle still have pine needles tangled in their tails.", "E sa ki soti Pik La Sèl yo gen kèk fèy pen ki mele nan ke yo toujou."),
      },
    },
    {
      id: "end-team", scene: "kite-race", ending: true,
      text: L(
        "« Et si on les portait ensemble ? » propose {hero}. Ti Toubiyon souffle doucement, très doucement, et les cent cerfs-volants montent d'un coup, plus haut qu'ils ne sont jamais montés. Les enfants du village courent tenir leurs ficelles. « Men anpil, chay pa lou ! » chantent les grands-parents : avec beaucoup de mains, la charge n'est pas lourde. La mission est réussie, et un enfant avec un talent pour {talent} vient de se faire un nouvel ami : le vent lui-même.",
        "“What if we carried them together?” {hero} suggests. Ti Toubiyon blows gently, very gently, and the hundred kites rise all at once, higher than they have ever flown. The village children run to grab their strings. “Men anpil, chay pa lou!” sing the grandparents: many hands make the load light. The mission is a success, and a child with a gift for {talent} has just made a new friend: the wind itself.",
        "« E si n te pote yo ansanm? » {hero} pwopoze. Ti Toubiyon soufle dousman, tou dousman, e san kap yo monte an menm tan, pi wo pase yo pa t janm monte. Timoun bouk la kouri vin kenbe fil yo. « Men anpil, chay pa lou! » granmoun yo chante. Misyon an reyisi, e yon timoun ki gen talan pou {talent} fèk fè yon nouvo zanmi: van an limenm."
      ),
      echoes: {
        "c1:falls": L("Une fine brume de Bassin Bleu dessine un arc-en-ciel sous les cerfs-volants.", "A fine mist from Bassin Bleu paints a rainbow beneath the kites.", "Yon ti vapè dlo Basen Ble desinen yon lakansyèl anba kap yo."),
        "c1:peak": L("Tout là-haut, le pic la Selle semble saluer chaque cerf-volant qui passe.", "High above, Pic la Selle seems to greet every kite that passes.", "Anlè a, Pik La Sèl sanble ap salye chak kap ki pase."),
      },
    },
  ],
};
