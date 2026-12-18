import { L } from "@/lib/i18n/locales";
import type { StoryDefinition } from "../types";

export const taptap: StoryDefinition = {
  slug: "le-tap-tap-des-etoiles",
  collection: "lari",
  sortOrder: 1,
  title: L("Le Tap-tap des étoiles", "The Tap-Tap of the Stars", "Taptap zetwal yo"),
  tagline: L("À minuit, Bèl Zetwal décolle.", "At midnight, Bèl Zetwal takes off.", "A minwi, Bèl Zetwal ap pran syèl la."),
  synopsis: L(
    "À Port-au-Prince, le tap-tap de Tonton Fanfan n'est pas un tap-tap comme les autres : à minuit, ses peintures s'allument et il s'envole vers les étoiles. Cette nuit, il a besoin d'un·e passager·e très spécial·e pour une mission céleste.",
    "In Port-au-Prince, Tonton Fanfan's tap-tap is no ordinary tap-tap: at midnight, its paintings light up and it flies off to the stars. Tonight, it needs a very special passenger for a mission in the sky.",
    "Pòtoprens, taptap Tonton Fanfan an pa yon taptap tankou lòt yo: a minwi, penti l yo limen e li pran vole al jwenn zetwal yo. Aswè a, li bezwen yon pasaje espesyal anpil pou yon misyon nan syèl la."
  ),
  fictionNote: L(
    "Les tap-taps ne volent pas (pas encore !) et le Marché des Nuages n'existe que dans cette histoire. Mais les tap-taps peints, la musique konpa et la berceuse « Dodo titit » sont bien réels.",
    "Tap-taps don't fly (not yet!) and the Cloud Market exists only in this story. But painted tap-taps, konpa music and the lullaby “Dodo titit” are all real.",
    "Taptap pa vole (poko!) e Mache Nyaj la egziste sèlman nan istwa sa a. Men taptap pentire, mizik konpa ak chante « Dodo titit » la se bagay ki vre."
  ),
  ageBands: ["3-5", "6-8", "9-12"],
  theme: { from: "#17152D", via: "#3B2A6B", to: "#C8553D", accent: "#E2BC7B", ink: "#F5E7CF" },
  coverScene: "taptap-sky",
  culture: ["taptap", "konpa", "dodo-titit", "kites"],
  missions: [
    { id: "star", label: L("Ramener une étoile perdue", "Bring back a lost star", "Remennen yon zetwal ki pèdi"), goal: L("ramener une petite étoile perdue à sa place dans le ciel", "bring a little lost star back to its place in the sky", "remennen yon ti zetwal ki pèdi nan plas li nan syèl la") },
    { id: "dreams", label: L("Livrer des rêves", "Deliver dreams", "Delivre rèv"), goal: L("livrer des rêves aux enfants endormis de toute l'île", "deliver dreams to the sleeping children of the whole island", "pote rèv bay tout timoun k ap dòmi sou zile a") },
    { id: "song", label: L("Retrouver la chanson de la Lune", "Find the Moon's song", "Jwenn chante Lalin nan"), goal: L("retrouver la chanson que la Lune a perdue", "find the song the Moon has lost", "jwenn chante Lalin te pèdi a") },
  ],
  start: "open",
  nodes: [
    {
      id: "open", scene: "taptap-street", next: "call",
      text: L(
        "Ce soir-là, à Port-au-Prince, la rue s'endort doucement. {hero} n'arrive pas à fermer les yeux. Devant la maison est garé Bèl Zetwal, le tap-tap de Tonton Fanfan, peint de poissons volants, de fleurs géantes et de lettres dorées. Tout près, {companion}, {companionKind}, chuchote : « Regarde… il brille ! »",
        "That evening in Port-au-Prince, the street is slowly falling asleep. {hero} cannot close an eye. In front of the house is parked Bèl Zetwal, Tonton Fanfan's tap-tap, painted with flying fish, giant flowers and golden letters. Close by, {companion}, {companionKind}, whispers: “Look… it's glowing!”",
        "Aswè sa a, Pòtoprens, lari a ap dòmi tou dousman. {hero} pa ka fèmen je. Devan kay la, gen Bèl Zetwal ki estasyone, taptap Tonton Fanfan, pentire ak pwason k ap vole, gwo flè ak lèt an lò. Toupre a, {companion}, {companionKind}, di tou ba: « Gade… l ap klere! »"
      ),
    },
    {
      id: "call", scene: "taptap-sky", next: "journey",
      text: L(
        "À minuit pile, les peintures du tap-tap s'allument. Les poissons nagent sur la carrosserie, les fleurs s'ouvrent. Tonton Fanfan tape deux fois sur la tôle : tap-tap ! « Monte vite, nous avons une mission : {mission}. » Et Bèl Zetwal s'envole au-dessus des toits, des palmiers et des cerfs-volants endormis.",
        "At midnight sharp, the tap-tap's paintings light up. The fish swim along its sides, the flowers open. Tonton Fanfan knocks twice on the metal: tap-tap! “Hop in, we have a mission: to {mission}.” And Bèl Zetwal rises above the rooftops, the palm trees and the sleeping kites.",
        "A minwi tapan, penti taptap la limen. Pwason yo naje sou kò machin nan, flè yo louvri. Tonton Fanfan frape de fwa sou tòl la: tap tap! « Monte vit, nou gen yon misyon: {mission}. » Epi Bèl Zetwal pran vole pi wo pase twati yo, pye palmis yo ak kap k ap dòmi yo."
      ),
    },
    {
      id: "journey", scene: "taptap-sky", next: "c1", lengths: ["medium", "long"],
      text: L(
        "Port-au-Prince devient un collier de lumières. La baie scintille, les mornes ressemblent à de grandes vagues sombres. Dans le tap-tap, les sièges sont couverts d'étoiles et la radio joue un konpa très doux que seules les comètes connaissent. {hero} colle son nez à la vitre : vue d'en haut, l'île est encore plus belle.",
        "Port-au-Prince becomes a necklace of lights. The bay sparkles, the hills look like great dark waves. Inside the tap-tap, the seats are covered in stars and the radio plays a soft konpa that only comets know. {hero} presses against the window: seen from above, the island is even more beautiful.",
        "Pòtoprens tounen yon kolye limyè. Bè a ap klere, mòn yo sanble gwo vag fonse. Andedan taptap la, ban yo kouvri ak zetwal e radyo a ap jwe yon konpa dous ke se sèl komèt yo ki konnen l. {hero} kole nen l sou vit la: lè w gade l anwo konsa, zile a pi bèl toujou."
      ),
    },
    {
      id: "c1", scene: "song-sky",
      text: L(
        "Au carrefour des nuages, deux routes s'ouvrent. À gauche, la Rivière de Lait, où flottent des barques de lumière. À droite, le Marché des Nuages, où l'on échange des rêves contre des chansons. Tonton Fanfan sourit dans le rétroviseur : « C'est toi qui choisis, {hero}. »",
        "At the crossroads of the clouds, two roads open up. To the left, the Milk River, where boats of light float by. To the right, the Cloud Market, where dreams are traded for songs. Tonton Fanfan smiles in the mirror: “You choose, {hero}.”",
        "Nan kafou nyaj yo, de wout louvri. Sou bò goch, Rivyè Lèt la, kote kannòt limyè ap flote. Sou bò dwat, Mache Nyaj la, kote moun twoke rèv pou chante. Tonton Fanfan souri nan retwovizè a: « Se ou k ap chwazi, {hero}. »"
      ),
      choice: {
        key: "c1",
        prompt: L("Quelle route prendre ?", "Which road should we take?", "Ki wout pou nou pran?"),
        options: [
          { id: "river", label: L("La Rivière de Lait", "The Milk River", "Rivyè Lèt la"), next: "c1-river" },
          { id: "market", label: L("Le Marché des Nuages", "The Cloud Market", "Mache Nyaj la"), next: "c1-market" },
        ],
      },
    },
    {
      id: "c1-river", scene: "milk-river", next: "place",
      text: L(
        "Bèl Zetwal glisse sur la Rivière de Lait comme un bateau. Des poissons-lanternes sautent à côté des roues en riant. Le plus vieux offre à {hero} une écaille d'argent : « Garde-la. Elle t'aidera toujours à retrouver le chemin de la maison. » {companion} la range avec soin.",
        "Bèl Zetwal glides along the Milk River like a boat. Lantern-fish leap beside the wheels, laughing. The oldest one gives {hero} a silver scale: “Keep it. It will always help you find your way home.” {companion} tucks it away carefully.",
        "Bèl Zetwal glise sou Rivyè Lèt la tankou yon bato. Pwason lantèn ap sote bò kawotchou yo, y ap ri. Pi granmoun nan bay {hero} yon kal ajan: « Kenbe l. L ap toujou ede w jwenn chemen lakay ou. » {companion} sere l byen."
      ),
    },
    {
      id: "c1-market", scene: "cloud-market", next: "place",
      text: L(
        "Au Marché des Nuages, des marchandes vendent des rêves en petits sachets : rêves de mangue, rêves de pluie, rêves de grandes vacances. {hero} chante une chanson de chez soi et reçoit en échange une poignée de poussière d'étoile, chaude comme du pain qui sort du four.",
        "At the Cloud Market, vendors sell dreams in little bags: mango dreams, rain dreams, summer-holiday dreams. {hero} sings a song from home and receives in exchange a handful of stardust, warm as bread fresh from the oven.",
        "Nan Mache Nyaj la, machann ap vann rèv nan ti sachè: rèv mango, rèv lapli, rèv gwo vakans. {hero} chante yon chante lakay, epi li resevwa yon ponyen pousyè zetwal an echanj, cho tankou pen ki fèk soti nan fou."
      ),
    },
    { id: "place", scene: "waterfall", isPlacePage: true, next: "mid", text: L("", "", "") },
    {
      id: "mid", scene: "comet-storm", next: "c2", lengths: ["long"],
      text: L(
        "Plus haut, une tempête de comètes secoue le tap-tap. Les lettres dorées se décollent une à une ! Avec le pouvoir de {power}, {hero} aide Tonton Fanfan à garder le cap, pendant que {companion} rattrape les lettres au vol et les recolle : B-È-L Z-E-T-W-A-L. Le tap-tap brille plus fort que jamais.",
        "Higher up, a comet storm shakes the tap-tap. The golden letters peel off one by one! With the power to {power}, {hero} helps Tonton Fanfan stay on course, while {companion} catches the letters in midair and sticks them back: B-È-L Z-E-T-W-A-L. The tap-tap shines brighter than ever.",
        "Pi wo, yon tanpèt komèt souke taptap la. Lèt an lò yo ap dekole youn apre lòt! Avèk pouvwa pou {power}, {hero} ede Tonton Fanfan kenbe direksyon an, pandan {companion} ap kenbe lèt yo nan lè a pou l rekole yo: B-È-L Z-E-T-W-A-L. Taptap la klere pi fò pase tout tan."
      ),
    },
    {
      id: "c2", scene: "song-sky",
      text: L(
        "Enfin, voici le bout du voyage. Mais derrière la Lune, une toute petite lumière tremble de peur : c'est elle qui détient la clé de la mission. {hero} sort {object} et s'avance doucement. Avec {trait}, comment l'approcher ?",
        "At last, here is the end of the journey. But behind the Moon, a tiny light is trembling with fear: it holds the key to the mission. {hero} takes out {object} and steps forward gently. With {trait}, how should {hero} approach it?",
        "Finalman, men bout vwayaj la. Men dèyè Lalin, yon ti limyè ap tranble ak laperèz: se li ki gen kle misyon an. {hero} rale {object} epi li avanse tou dousman. Ak {trait}, kijan pou l pwoche l?"
      ),
      choice: {
        key: "c2",
        prompt: L("Que fait {hero} ?", "What does {hero} do?", "Kisa {hero} fè?"),
        options: [
          { id: "lullaby", label: L("Chanter « Dodo titit »", "Sing “Dodo titit”", "Chante « Dodo titit »"), next: "end-lullaby" },
          { id: "tale", label: L("Raconter une histoire de chez soi", "Tell a story from home", "Rakonte yon istwa lakay"), next: "end-tale" },
        ],
      },
    },
    {
      id: "end-lullaby", scene: "dawn-home", ending: true,
      text: L(
        "{hero} fredonne « Dodo titit », la berceuse que chantent les grands-mères d'Haïti. La petite lumière cesse de trembler et vient se blottir contre {object}. La mission est réussie ! Au petit matin, Bèl Zetwal se gare devant la maison comme si de rien n'était… et Tonton Fanfan fait un clin d'œil. Grâce à son talent pour {talent}, {hero} sait que d'autres voyages l'attendent.",
        "{hero} hums “Dodo titit”, the lullaby Haitian grandmothers sing. The little light stops trembling and snuggles against {object}. The mission is a success! At dawn, Bèl Zetwal parks in front of the house as if nothing had happened… and Tonton Fanfan winks. With a gift for {talent}, {hero} knows more journeys are waiting.",
        "{hero} chantonnen « Dodo titit », chante dodo grann Ayiti yo konn chante a. Ti limyè a sispann tranble, li vin kole kò l sou {object}. Misyon an reyisi! Granmaten, Bèl Zetwal estasyone devan kay la kòmsi anyen pa t pase… e Tonton Fanfan bat je. Gras ak talan li pou {talent}, {hero} konnen lòt vwayaj ap tann li."
      ),
      echoes: {
        "c1:river": L("Dans sa poche, l'écaille d'argent brille encore.", "In a pocket, the silver scale is still shining.", "Nan pòch li, kal ajan an toujou ap klere."),
        "c1:market": L("Sur l'oreiller, il reste un peu de poussière d'étoile, chaude comme du pain.", "On the pillow, a little stardust remains, warm as bread.", "Sou zòrye a, rete yon ti pousyè zetwal, cho tankou pen."),
      },
    },
    {
      id: "end-tale", scene: "dawn-home", ending: true,
      text: L(
        "{hero} raconte le lakou, les mangues sucrées, les rires du dimanche et les cerfs-volants de Pâques. La petite lumière écoute, émerveillée, puis s'approche : « Ta maison a l'air si lumineuse ! » Elle accepte de suivre {object}, et la mission est réussie. Au retour, tout le ciel semble danser le konpa. Grâce à son talent pour {talent}, {hero} a déjà envie de repartir.",
        "{hero} tells of the lakou, sweet mangoes, Sunday laughter and Easter kites. The little light listens, amazed, then comes closer: “Your home sounds so bright!” It agrees to follow {object}, and the mission is a success. On the way back, the whole sky seems to dance konpa. With a gift for {talent}, {hero} already wants to set off again.",
        "{hero} rakonte lakou a, mango dous yo, ri dimanch yo ak kap Pak yo. Ti limyè a koute, li sezi, epi li pwoche: « Lakay ou sanble li klere anpil! » Li dakò swiv {object}, e misyon an reyisi. Sou wout retou a, tout syèl la sanble ap danse konpa. Gras ak talan li pou {talent}, {hero} gen tan anvi pati ankò."
      ),
      echoes: {
        "c1:river": L("Et l'écaille d'argent, dans sa poche, montre déjà le chemin du prochain voyage.", "And the silver scale in a pocket already points the way to the next journey.", "E kal ajan an, nan pòch li, deja ap montre chemen pwochen vwayaj la."),
        "c1:market": L("Et la poussière d'étoile du Marché des Nuages scintille encore au bout de ses doigts.", "And the stardust from the Cloud Market still sparkles on {hero}'s fingertips.", "E pousyè zetwal Mache Nyaj la toujou ap klere nan pwent dwèt li."),
      },
    },
  ],
};
