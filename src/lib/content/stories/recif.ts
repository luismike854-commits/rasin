import { L } from "@/lib/i18n/locales";
import type { StoryDefinition } from "../types";

export const recif: StoryDefinition = {
  slug: "les-gardiens-du-recif",
  collection: "lanme",
  sortOrder: 8,
  title: L("Les Gardiens du récif", "The Reef Guardians", "Gadyen resif la"),
  tagline: L("Une tempête approche. Le récif a besoin de toi.", "A storm is coming. The reef needs you.", "Yon tanpèt ap vini. Resif la bezwen w."),
  synopsis: L(
    "À Île-à-Vache, une tempête approche et Grann Karèt, la plus vieille tortue de la baie, appelle à l'aide. Il faut tenir la barre dans les vagues géantes, plonger sous la mer, explorer une grotte ou une épave… et sauver ses petits avant que la tempête ne frappe le récif.",
    "On Île-à-Vache, a storm is coming and Grann Karèt, the oldest turtle in the bay, is calling for help. You'll have to hold the tiller through giant waves, dive under the sea, explore a cave or a shipwreck… and save her little ones before the storm hits the reef.",
    "Sou Ilavach, yon tanpèt ap vini e Grann Karèt, pi vye karèt nan bè a, ap rele anmwe. Fò w kenbe bar la nan vag jeyan yo, plonje anba lanmè, fouye yon gwòt oswa yon vye bato ki koule… e sove pitit li yo anvan tanpèt la frape resif la."
  ),
  fictionNote: L(
    "Les tortues ne parlent pas, et Grann Karèt, Chatwouy et la bulle d'air magique n'existent que dans cette histoire. Mais Île-à-Vache, ses barques de pêcheurs et les tortues de mer des eaux d'Haïti sont bien réelles. Et les vieux filets perdus en mer sont un vrai danger pour les animaux marins.",
    "Turtles don't talk, and Grann Karèt, Chatwouy and the magic air bubble exist only in this story. But Île-à-Vache, its fishing boats and the sea turtles of Haiti's waters are all real. And old nets lost at sea are a real danger for sea animals.",
    "Karèt pa pale, e Grann Karèt, Chatwouy ak boul lè majik la egziste sèlman nan istwa sa a. Men Ilavach, kannòt pechè li yo ak karèt ki nan dlo Ayiti yo se bagay ki vre. E vye filè ki pèdi nan lanmè se yon vrè danje pou bèt lanmè yo."
  ),
  ageBands: ["6-8", "9-12"],
  theme: { from: "#17152D", via: "#1F4E7A", to: "#4A9B98", accent: "#E2BC7B", ink: "#F5E7CF" },
  coverScene: "island",
  culture: ["ile-a-vache", "tortues-marines"],
  missions: [
    { id: "turtles", label: L("Libérer les bébés tortues", "Free the baby turtles", "Libere ti karèt yo"), goal: L("libérer les bébés tortues prisonniers d'un vieux filet perdu", "free the baby turtles caught in an old lost net", "libere ti karèt yo ki pran nan yon vye filè ki pèdi") },
    { id: "grann", label: L("Aider Grann Karèt", "Help Grann Karèt", "Ede Grann Karèt"), goal: L("aider Grann Karèt à sauver sa famille", "help Grann Karèt save her family", "ede Grann Karèt sove fanmi l") },
    { id: "reef", label: L("Protéger le récif", "Protect the reef", "Pwoteje resif la"), goal: L("protéger les habitants du récif", "protect the creatures of the reef", "pwoteje bèt ki rete nan resif la") },
  ],
  start: "open",
  nodes: [
    {
      id: "open", scene: "island", next: "call",
      text: L(
        "À l'aube, sur la plage d'Île-à-Vache, les pêcheurs poussent leurs barques à la mer. {hero} aide Tonton Djo à hisser la voile de Bèl Lanmè, sa barque bleue et rouge. {companion}, {companionKind}, surveille l'horizon. Soudain, une tête ridée sort de l'eau : c'est Grann Karèt, la plus vieille tortue de mer de la baie. « Vite, les enfants ! Une tempête arrive, et mes petits ont disparu près du récif. »",
        "At dawn, on the beach of Île-à-Vache, the fishermen push their boats out to sea. {hero} helps Tonton Djo raise the sail of Bèl Lanmè, his blue and red boat. {companion}, {companionKind}, watches the horizon. Suddenly, a wrinkled head pops out of the water: it's Grann Karèt, the oldest sea turtle in the bay. “Quick, children! A storm is coming, and my little ones have gone missing near the reef.”",
        "Bò granmaten, sou plaj Ilavach, pechè yo ap pouse kannòt yo nan lanmè. {hero} ap ede Tonton Djo leve vwal Bèl Lanmè, kannòt li ki ble ak wouj la. {companion}, {companionKind}, ap veye orizon an. Toudenkou, yon tèt ki gen pli soti nan dlo a: se Grann Karèt, pi vye karèt nan bè a. « Vit, timoun yo! Gen yon tanpèt k ap vini, e pitit mwen yo disparèt bò resif la. »"
      ),
    },
    {
      id: "call", scene: "sea-storm", next: "journey",
      text: L(
        "Le ciel devient noir d'un coup. Le vent hurle, les vagues se dressent, hautes comme des maisons ! Bèl Lanmè grimpe, retombe, grimpe encore. « Tiens la barre, {hero} ! » crie Tonton Djo en luttant avec la voile. {hero} serre le bois de toutes ses forces. Pas de temps à perdre : il faut {mission}, avant que la tempête ne frappe le récif.",
        "The sky turns black all at once. The wind howls, the waves rise up as tall as houses! Bèl Lanmè climbs, crashes down, climbs again. “Hold the tiller, {hero}!” shouts Tonton Djo, wrestling with the sail. {hero} grips the wood with all their strength. No time to lose: they must {mission} before the storm hits the reef.",
        "Syèl la vin nwa yon sèl kou. Van an ap rele, vag yo kanpe, wo tankou kay! Bèl Lanmè monte, retonbe, monte ankò. « Kenbe bar la, {hero}! » Tonton Djo rele pandan l ap goumen ak vwal la. {hero} sere bwa a ak tout fòs li. Pa gen tan pou pèdi: fò yo {mission} anvan tanpèt la frape resif la."
      ),
    },
    {
      id: "journey", scene: "sea-storm", next: "c1", lengths: ["medium", "long"],
      text: L(
        "Une vague géante se dresse devant eux. Avec {trait}, {hero} tourne la barre au dernier moment : Bèl Lanmè glisse sur le flanc de la vague comme une planche sur une colline ! Un éclair déchire le ciel, la voile claque, une corde se casse. {companion} l'attrape au vol, et {hero} la rattache d'un nœud solide, comme Tonton Djo l'a appris. « Bravo, capitaine ! » rit le vieux pêcheur, trempé de la tête aux pieds.",
        "A giant wave rises in front of them. With {trait}, {hero} turns the tiller at the last second: Bèl Lanmè slides down the side of the wave like a board down a hill! Lightning tears the sky, the sail snaps, a rope breaks. {companion} catches it in midair, and {hero} ties it back with a strong knot, just as Tonton Djo taught. “Well done, captain!” laughs the old fisherman, soaked from head to toe.",
        "Yon vag jeyan kanpe devan yo. Ak {trait}, {hero} vire bar la nan dènye segonn: Bèl Lanmè glise sou flan vag la tankou yon planch sou yon ti mòn! Yon zèklè chire syèl la, vwal la frape, yon kòd kase. {companion} kenbe l nan lè a, e {hero} remare l ak yon bon ne, jan Tonton Djo te montre. « Bravo, kapitèn! » vye pechè a ri, li mouye depi nan tèt rive nan pye."
      ),
    },
    {
      id: "c1", scene: "reef",
      text: L(
        "Grann Karèt souffle autour de {hero} et de {companion} une grosse bulle d'air brillante : « Avec ça, vous respirerez sous la mer. Plongez ! » Plouf ! Sous les vagues, tout devient calme et bleu. Le récif s'étend à perte de vue, plein de coraux et de poissons qui filent se cacher. Deux chemins s'ouvrent : une grotte sombre où brillent de petites lumières, et l'épave d'un vieux navire couché sur le sable.",
        "Grann Karèt blows a big shining bubble of air around {hero} and {companion}: “With this, you can breathe under the sea. Dive!” Splash! Beneath the waves, everything turns calm and blue. The reef stretches as far as the eye can see, full of coral and fish darting off to hide. Two paths open up: a dark cave where little lights twinkle, and the wreck of an old ship lying on the sand.",
        "Grann Karèt soufle yon gwo boul lè ki klere toutotou {hero} ak {companion}: « Avèk sa, n ap ka respire anba lanmè. Plonje! » Plouf! Anba vag yo, tout bagay vin kalm e ble. Resif la lonje pi lwen pase je ka wè, plen koray ak pwason k ap kouri al kache. De chemen louvri: yon gwòt nwa kote ti limyè ap klere, ak yon vye bato ki koule, kouche sou sab la."
      ),
      choice: {
        key: "c1",
        prompt: L("Quel chemin prendre ?", "Which way to go?", "Ki chemen pou n pran?"),
        options: [
          { id: "cave", label: L("La grotte aux lumières", "The cave of lights", "Gwòt limyè yo"), next: "c1-cave" },
          { id: "wreck", label: L("Le vieux navire", "The old ship", "Vye bato a"), next: "c1-wreck" },
        ],
      },
    },
    {
      id: "c1-cave", scene: "reef", pose: "move", next: "place",
      text: L(
        "Dans la grotte, de minuscules poissons-lanternes éclairent le chemin. Soudain, un courant puissant aspire {hero} vers le fond ! Avec le pouvoir de {power}, {hero} se faufile entre les rochers, évite une murène grincheuse et ressort de l'autre côté, {companion} juste derrière. Là, coincé dans un trou, un petit lanbi rose appelle à l'aide. {hero} le libère : « Merci ! Je connais le chemin vers les bébés tortues. Suivez-moi ! »",
        "In the cave, tiny lantern fish light the way. Suddenly, a powerful current pulls {hero} toward the bottom! With the power to {power}, {hero} squeezes between the rocks, dodges a grumpy moray eel and pops out the other side, {companion} close behind. There, stuck in a hole, a little pink conch is calling for help. {hero} frees it: “Thank you! I know the way to the baby turtles. Follow me!”",
        "Nan gwòt la, ti pwason-lantèn ap klere chemen an. Toudenkou, yon gwo kouran rale {hero} desann nan fon an! Avèk pouvwa pou {power}, {hero} faufile ant wòch yo, li evite yon gwo zangi ki move, e li soti lòt bò a, {companion} jis dèyè. La, bloke nan yon twou, yon ti lanbi woz ap rele anmwe. {hero} libere l: « Mèsi! Mwen konn chemen pou al jwenn ti karèt yo. Swiv mwen! »"
      ),
    },
    {
      id: "c1-wreck", scene: "shipwreck", next: "place",
      text: L(
        "Le vieux navire est couvert d'algues et de coquillages. Dès que {hero} passe la porte de la cale, huit grands bras surgissent de l'ombre : c'est Chatwouy, la plus grande pieuvre de toute la mer ! Elle fonce… puis s'arrête net. Un de ses bras est pris dans une vieille corde. Sans peur, {hero} défait les nœuds un par un, pendant que {companion} retient son souffle. Libre, Chatwouy sourit de tous ses bras : « Je sais où sont les bébés tortues. Accrochez-vous ! »",
        "The old ship is covered in seaweed and shells. As soon as {hero} slips through the hatch, eight long arms burst out of the shadows: it's Chatwouy, the biggest octopus in the whole sea! She charges… then stops short. One of her arms is caught in an old rope. Without fear, {hero} undoes the knots one by one, while {companion} holds still. Free at last, Chatwouy smiles with all her arms: “I know where the baby turtles are. Hold on tight!”",
        "Vye bato a kouvri ak zèb lanmè ak kokiyaj. Depi {hero} pase pòt kal la, uit gwo bra soti nan fènwa a: se Chatwouy, pi gwo chatwouy nan tout lanmè a! Li fonse… epi li kanpe sèk. Youn nan bra l pran nan yon vye kòd. San pè, {hero} defèt ne yo youn apre lòt, pandan {companion} ap kenbe souf li. Lè l lib, Chatwouy souri ak tout bra l: « Mwen konn kote ti karèt yo ye. Kenbe fò! »"
      ),
    },
    { id: "place", scene: "island", isPlacePage: true, next: "mid", text: L("", "", "") },
    {
      id: "mid", scene: "reef", pose: "move", next: "c2", lengths: ["long"],
      text: L(
        "De retour sous la mer, le courant de la tempête les attrape et les emporte à toute vitesse ! Ils dévalent un canyon de corail, frôlent un banc de méduses, passent sous une arche de roche en se baissant juste à temps. {hero} garde les yeux grands ouverts et dirige la course, {companion} à ses côtés. « C'est mieux qu'une course de tap-taps ! » crie {companion}. Enfin, le courant les dépose dans une prairie d'algues, tout près du but.",
        "Back under the sea, the storm current grabs them and sweeps them away at full speed! They race down a coral canyon, skim past a swarm of jellyfish, duck under a rock arch just in time. {hero} keeps both eyes wide open and steers the ride, {companion} alongside. “This is better than a tap-tap race!” shouts {companion}. At last, the current drops them in a meadow of seaweed, very close to their goal.",
        "Lè yo tounen anba lanmè, kouran tanpèt la pran yo e li pote yo ale a tout vitès! Yo desann yon kanyon koray, yo fwote yon bann ti bèt lanmè ki konn pike, yo bese anba yon ak wòch jis a tan. {hero} kenbe je l byen louvri e l ap dirije kous la, {companion} bò kote l. « Sa pi bon pase yon kous taptap! » {companion} rele. Finalman, kouran an depoze yo nan yon jaden zèb lanmè, tou pre kote yo prale a."
      ),
    },
    {
      id: "c2", scene: "reef",
      text: L(
        "Enfin, derrière une arche de corail, les voilà : six bébés tortues, prisonniers d'un vieux filet de pêche perdu. Plus elles se débattent, plus le filet se resserre, et le courant le pousse vers les rochers. Grann Karèt arrive, affolée. {hero} sort {object} et réfléchit très vite. Comment les libérer ?",
        "At last, behind an arch of coral, there they are: six baby turtles, trapped in an old lost fishing net. The more they struggle, the tighter it gets, and the current is pushing it toward the rocks. Grann Karèt arrives, frantic. {hero} takes out {object} and thinks fast. How to set them free?",
        "Finalman, dèyè yon ak koray, men yo: sis ti karèt ki pran nan yon vye filè pèch ki pèdi. Plis yo goumen, plis filè a sere, e kouran an ap pouse l sou wòch yo. Grann Karèt rive, li pè anpil. {hero} soti {object} e li reflechi vit vit. Ki jan pou n libere yo?"
      ),
      choice: {
        key: "c2",
        prompt: L("Comment libérer les tortues ?", "How to free the turtles?", "Ki jan pou n libere ti karèt yo?"),
        options: [
          { id: "knots", label: L("Défaire le filet maille par maille", "Untie the net knot by knot", "Defèt filè a ne pa ne"), next: "end-knots" },
          { id: "reef", label: L("Appeler tout le récif à l'aide", "Call the whole reef for help", "Rele tout resif la vin ede"), next: "end-reef" },
        ],
      },
    },
    {
      id: "end-knots", scene: "island", pose: "move", ending: true,
      text: L(
        "{hero} se met au travail : une maille, puis une autre, puis une autre encore. Les doigts tremblent, le courant tire, mais {hero} ne lâche rien. Clac ! La dernière maille cède, et les six bébés tortues filent vers la lumière. Quand {hero} remonte à la surface, la tempête est finie. Un arc-en-ciel se lève sur Île-à-Vache, et Tonton Djo agite les bras de joie. La mission est réussie. Ce soir, sur la plage, tout le village fêtera un enfant au grand talent pour {talent}… et ramènera le vieux filet à terre, pour qu'il ne piège plus personne.",
        "{hero} gets to work: one knot, then another, then another. Fingers shaking, the current pulling, but {hero} never gives up. Snap! The last knot gives way, and the six baby turtles dart toward the light. When {hero} rises to the surface, the storm is over. A rainbow rises over Île-à-Vache, and Tonton Djo waves his arms with joy. The mission is a success. Tonight, on the beach, the whole village will celebrate a child with a great gift for {talent}… and bring the old net ashore, so it never traps anyone again.",
        "{hero} mete l nan travay: yon ne, epi yon lòt, epi yon lòt ankò. Dwèt yo ap tranble, kouran an ap rale, men {hero} pa lage. Klak! Dènye ne a lage, e sis ti karèt yo file al jwenn limyè a. Lè {hero} remonte sou dlo a, tanpèt la fini. Yon lakansyèl leve sou Ilavach, e Tonton Djo ap souke bra l ak kè kontan. Misyon an reyisi. Aswè a, sou plaj la, tout bouk la pral fete yon timoun ki gen gwo talan pou {talent}… e yo pral pote vye filè a atè, pou l pa janm pran pèsonn ankò."
      ),
      echoes: {
        "c1:cave": L("Le petit lanbi rose sonne de toutes ses forces pour saluer les tortues.", "The little pink conch blows with all its might to cheer the turtles.", "Ti lanbi woz la ap kònen ak tout fòs li pou salye ti karèt yo."),
        "c1:wreck": L("Et du fond de son vieux navire, Chatwouy salue de ses huit bras.", "And from the depths of her old ship, Chatwouy waves all eight arms.", "E depi nan fon vye bato li a, Chatwouy ap salye ak uit bra l."),
      },
    },
    {
      id: "end-reef", scene: "reef", ending: true,
      text: L(
        "{hero} prend une grande inspiration et appelle : « Tout le monde, à l'aide ! » Des poissons de toutes les couleurs arrivent, puis des crabes, puis un banc de sardines argentées. Avec Grann Karèt, chacun tire un fil, mord une corde, pousse de toutes ses forces. Crrrac ! Le filet se déchire, et les six bébés tortues sont libres ! Là-haut, la tempête s'éloigne. La mission est réussie, et depuis ce jour, à Île-à-Vache, on raconte qu'un enfant avec un talent pour {talent} est devenu l'ami de tout le récif.",
        "{hero} takes a deep breath and calls out: “Everyone, help!” Fish of every color arrive, then crabs, then a school of silver sardines. Together with Grann Karèt, each one pulls a strand, bites a rope, pushes with all its strength. Crrrack! The net tears apart, and the six baby turtles are free! Up above, the storm drifts away. The mission is a success, and ever since, on Île-à-Vache, people say that a child with a gift for {talent} became the friend of the whole reef.",
        "{hero} pran yon gwo souf e li rele: « Tout moun, vin ede! » Pwason tout koulè rive, apre sa krab, apre sa yon bann sadin ajan. Ansanm ak Grann Karèt, chak moun rale yon fil, mòde yon kòd, pouse ak tout fòs li. Krrrak! Filè a chire, e sis ti karèt yo lib! Anwo a, tanpèt la ap ale. Misyon an reyisi, e depi jou sa a, sou Ilavach, moun rakonte yon timoun ki gen talan pou {talent} te vin zanmi tout resif la."
      ),
      echoes: {
        "c1:cave": L("Le petit lanbi rose dirige la foule comme un chef d'orchestre.", "The little pink conch leads the crowd like a conductor.", "Ti lanbi woz la ap dirije tout moun tankou yon chèf òkès."),
        "c1:wreck": L("Chatwouy tire avec ses huit bras à la fois : personne ne tire plus fort qu'elle !", "Chatwouy pulls with all eight arms at once: nobody pulls harder!", "Chatwouy ap rale ak uit bra l an menm tan: pèsonn pa rale pi fò pase l!"),
      },
    },
  ],
};
