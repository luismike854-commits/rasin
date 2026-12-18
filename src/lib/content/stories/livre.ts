import { L } from "@/lib/i18n/locales";
import type { StoryDefinition } from "../types";

export const livre: StoryDefinition = {
  slug: "le-livre-que-personne-n-a-encore-ecrit",
  collection: "demen",
  sortOrder: 6,
  title: L("Le Livre que personne n'a encore écrit", "The Book No One Has Written Yet", "Liv pèsonn poko ekri a"),
  tagline: L("Ses pages sont blanches. Pour l'instant.", "Its pages are blank. For now.", "Paj li yo blan. Pou kounye a."),
  synopsis: L(
    "Dans une petite librairie de Port-au-Prince, un livre sans titre attend sur la plus haute étagère. Ses pages sont blanches… jusqu'à ce que quelqu'un ose imaginer. Ce qu'on y dessine devient réel, et il ouvre un passage vers l'Haïti de demain.",
    "In a little bookshop in Port-au-Prince, a book with no title waits on the highest shelf. Its pages are blank… until someone dares to imagine. Whatever is drawn in it becomes real, and it opens a passage to the Haiti of tomorrow.",
    "Nan yon ti libreri Pòtoprens, yon liv san tit ap tann sou pi wo etajè a. Paj li yo blan… jiskaske yon moun gen kouraj imajine. Sa w desinen ladan l tounen vre, e li louvri yon pasaj pou Ayiti demen."
  ),
  fictionNote: L(
    "Le livre magique et la ville du futur sont inventés : c'est à toi de les imaginer ! Mais le créole haïtien, la peinture haïtienne et le Centre d'Art sont bien réels.",
    "The magic book and the city of the future are invented: they're yours to imagine! But Haitian Creole, Haitian painting and the Centre d'Art are all real.",
    "Liv majik la ak vil demen an se envansyon: se ou ki pou imajine yo! Men kreyòl ayisyen, penti ayisyen ak Sant Da a se bagay ki vre."
  ),
  ageBands: ["6-8", "9-12"],
  theme: { from: "#0F1E26", via: "#1F4E5A", to: "#4A9B98", accent: "#E2BC7B", ink: "#F5E7CF" },
  coverScene: "blank-book",
  culture: ["kreyol", "centre-art", "konpa"],
  missions: [
    { id: "first-page", label: L("Écrire la première page de demain", "Write tomorrow's first page", "Ekri premye paj demen"), goal: L("écrire la toute première page de demain", "write the very first page of tomorrow", "ekri premye paj demen an") },
    { id: "words", label: L("Retrouver les mots envolés", "Find the flown-away words", "Jwenn mo ki pran vole yo"), goal: L("retrouver les mots qui se sont envolés du livre", "find the words that flew out of the book", "jwenn mo ki te pran vole soti nan liv la") },
    { id: "city", label: L("Inventer une ville pour tous", "Invent a city for everyone", "Envante yon vil pou tout moun"), goal: L("inventer une ville où chacun trouve sa place", "invent a city where everyone has a place", "envante yon vil kote chak moun jwenn plas yo") },
  ],
  start: "open",
  nodes: [
    {
      id: "open", scene: "blank-book", next: "call",
      text: L(
        "La librairie sent le papier et le café. Sur la plus haute étagère, entre un dictionnaire créole et un livre de peintures, un livre sans titre brille faiblement. {hero} grimpe sur l'escabeau, aidé par {companion}, {companionKind}. Le livre est léger comme une plume. Toutes ses pages sont blanches.",
        "The bookshop smells of paper and coffee. On the highest shelf, between a Creole dictionary and a book of paintings, an untitled book glows faintly. {hero} climbs the stepladder, helped by {companion}, {companionKind}. The book is as light as a feather. All its pages are blank.",
        "Libreri a santi papye ak kafe. Sou pi wo etajè a, ant yon diksyonè kreyòl ak yon liv penti, yon liv san tit ap klere tou piti. {hero} monte sou ti eskalye a, {companion}, {companionKind}, ede l. Liv la lejè tankou yon plim. Tout paj li yo blan."
      ),
    },
    {
      id: "call", scene: "blank-book", next: "journey",
      text: L(
        "Sur la première page, des lettres apparaissent toutes seules, en créole : « Bonjou ! Mwen se yon liv ki poko ekri. » Puis en dessous : « Il me faut un auteur pour {mission}. Tout ce que tu imagineras ici deviendra vrai. » {hero} prend un crayon. Le crayon tremble d'impatience.",
        "On the first page, letters appear all by themselves, in Creole: “Bonjou! Mwen se yon liv ki poko ekri.” Then below: “I need an author to {mission}. Everything you imagine here will come true.” {hero} picks up a pencil. The pencil trembles with impatience.",
        "Sou premye paj la, lèt parèt poukont yo: « Bonjou! Mwen se yon liv ki poko ekri. » Epi anba a: « Mwen bezwen yon otè pou {mission}. Tout sa w imajine isit la ap tounen vre. » {hero} pran yon kreyon. Kreyon an ap tranble tèlman li prese."
      ),
    },
    {
      id: "journey", scene: "future-city", next: "c1", lengths: ["medium", "long"],
      text: L(
        "{hero} dessine une porte. Elle s'ouvre… sur Port-au-Prince dans cent ans ! Des tap-taps solaires glissent sans bruit, peints de couleurs qui changent avec la musique. Des jardins suspendus débordent de mangues et de fleurs, et les toits sont couverts de panneaux qui boivent le soleil. {companion} en reste bouche bée.",
        "{hero} draws a door. It opens… onto Port-au-Prince a hundred years from now! Solar tap-taps glide silently, painted in colors that change with the music. Hanging gardens overflow with mangoes and flowers, and the roofs are covered with panels that drink the sunlight. {companion} is speechless.",
        "{hero} desinen yon pòt. Li louvri… sou Pòtoprens nan san an! Taptap solè ap glise san fè bri, pentire ak koulè ki chanje ak mizik la. Jaden k ap pann yo plen mango ak flè, e twati yo kouvri ak panno k ap bwè solèy. {companion} rete bouch be."
      ),
    },
    {
      id: "c1", scene: "future-city",
      text: L(
        "Mais une partie de la ville est encore blanche, comme une page qui attend. Le livre murmure : « Que veux-tu y créer en premier, {hero} ? Une place, avec des dessins ? Ou une chanson, qui donnera vie aux rues ? »",
        "But part of the city is still white, like a page that is waiting. The book murmurs: “What would you like to create there first, {hero}? A square, with drawings? Or a song that will bring the streets to life?”",
        "Men yon pati nan vil la toujou blan, tankou yon paj k ap tann. Liv la di tou ba: « Kisa w ta renmen kreye la an premye, {hero}? Yon plas, ak desen? Oswa yon chante ki pral bay lari yo lavi? »"
      ),
      choice: {
        key: "c1",
        prompt: L("Que créer d'abord ?", "What to create first?", "Kisa pou n kreye an premye?"),
        options: [
          { id: "draw", label: L("Dessiner une grande place", "Draw a great square", "Desinen yon gwo plas"), next: "c1-draw" },
          { id: "sing", label: L("Écrire une chanson", "Write a song", "Ekri yon chante"), next: "c1-sing" },
        ],
      },
    },
    {
      id: "c1-draw", scene: "future-city", next: "place",
      text: L(
        "{hero} dessine une grande place avec un manguier géant au milieu, des bancs pour les grands-parents et des murs entiers pour les peintres. Aussitôt, des artistes arrivent avec leurs pinceaux, comme ceux qui peignent Haïti depuis toujours. Les murs se couvrent de marchés, de montagnes et d'oiseaux.",
        "{hero} draws a great square with a giant mango tree in the middle, benches for grandparents and whole walls for painters. At once, artists arrive with their brushes, like those who have always painted Haiti. The walls fill with markets, mountains and birds.",
        "{hero} desinen yon gwo plas ak yon pye mango jeyan nan mitan l, ban pou granmoun yo ak mi antye pou pent yo. Menm kote a, atis rive ak penso yo, tankou sa ki toujou ap pentire Ayiti. Mi yo kouvri ak mache, mòn ak zwazo."
      ),
    },
    {
      id: "c1-sing", scene: "song-sky", next: "place",
      text: L(
        "{hero} écrit une chanson en créole, et les mots s'envolent de la page comme des papillons. Partout où ils se posent, les rues se mettent à vivre : une marchande rit, un tap-tap klaxonne en rythme, des enfants dansent le konpa sur le trottoir. La ville entière fredonne.",
        "{hero} writes a song in Creole, and the words fly off the page like butterflies. Wherever they land, the streets come alive: a market woman laughs, a tap-tap honks in rhythm, children dance konpa on the sidewalk. The whole city hums along.",
        "{hero} ekri yon chante an kreyòl, e mo yo pran vole soti sou paj la tankou papiyon. Tout kote yo poze, lari yo pran lavi: yon machann ri, yon taptap klaksonen an ritm, timoun ap danse konpa sou twotwa a. Tout vil la ap chantonnen."
      ),
    },
    { id: "place", scene: "island", isPlacePage: true, next: "mid", text: L("", "", "") },
    {
      id: "mid", scene: "blank-book", next: "c2", lengths: ["long"],
      text: L(
        "Soudain, une rafale de vent tourne les pages à toute vitesse : les dessins s'effacent ! Avec le pouvoir de {power}, {hero} ralentit les pages, et {companion} pose ses pattes sur les coins pour les tenir. « Un livre, ça se protège », dit le livre, reconnaissant. Les couleurs reviennent, plus vives encore.",
        "Suddenly, a gust of wind flips the pages at full speed: the drawings are fading! With the power to {power}, {hero} slows the pages down, and {companion} holds the corners flat. “A book must be protected,” says the book, grateful. The colors come back, brighter than before.",
        "Toudenkou, yon kout van vire paj yo byen vit: desen yo ap efase! Avèk pouvwa pou {power}, {hero} fè paj yo ralanti, e {companion} kenbe kwen yo. « Yon liv, se pou pwoteje l », liv la di, li rekonesan. Koulè yo tounen, pi klere toujou."
      ),
    },
    {
      id: "c2", scene: "blank-book",
      text: L(
        "Il ne reste qu'une page : la dernière. Le livre demande : « Comment veux-tu finir cette histoire ? » {hero} pose {object} à côté du crayon et réfléchit, avec {trait}. C'est la décision la plus importante de toutes.",
        "Only one page is left: the last one. The book asks: “How do you want to end this story?” {hero} sets {object} next to the pencil and thinks, with {trait}. It is the most important decision of all.",
        "Rete yon sèl paj: dènye a. Liv la mande: « Kijan w vle fini istwa sa a? » {hero} mete {object} bò kreyon an e l ap reflechi, ak {trait}. Se desizyon ki pi enpòtan an."
      ),
      choice: {
        key: "c2",
        prompt: L("Comment finir le livre ?", "How should the book end?", "Kijan pou liv la fini?"),
        options: [
          { id: "party", label: L("Une grande fête dans toute la ville", "A big party across the whole city", "Yon gwo fèt nan tout vil la"), next: "end-party" },
          { id: "blank", label: L("Laisser une page blanche pour le prochain enfant", "Leave a blank page for the next child", "Kite yon paj blan pou pwochen timoun nan"), next: "end-blank" },
        ],
      },
    },
    {
      id: "end-party", scene: "future-city", ending: true,
      text: L(
        "{hero} écrit : « Et toute la ville fit la fête. » Aussitôt, des lanternes s'allument, les tap-taps solaires se garent en cercle, les grands-parents racontent des contes et les enfants inventent de nouveaux jeux. La mission est réussie ! Quand {hero} referme le livre, son titre est enfin apparu, en lettres d'or… avec un nom d'auteur : {hero}, qui avait un si beau talent pour {talent}.",
        "{hero} writes: “And the whole city celebrated.” At once, lanterns light up, solar tap-taps park in a circle, grandparents tell tales and children invent new games. The mission is a success! When {hero} closes the book, its title has finally appeared in golden letters… with an author's name: {hero}, who had such a fine gift for {talent}.",
        "{hero} ekri: « E tout vil la fè fèt. » Menm kote a, lantèn limen, taptap solè yo estasyone an wonn, granmoun yo rakonte kont e timoun yo envante nouvo jwèt. Misyon an reyisi! Lè {hero} fèmen liv la, tit li finalman parèt, an lèt an lò… ak non yon otè: {hero}, ki te gen yon si bèl talan pou {talent}."
      ),
      echoes: {
        "c1:draw": L("Sur la grande place, le manguier géant porte des lampions.", "In the great square, the giant mango tree is hung with lanterns.", "Sou gwo plas la, pye mango jeyan an pote lanpyon."),
        "c1:sing": L("Et tout le monde chante la chanson de {hero}.", "And everyone sings {hero}'s song.", "E tout moun ap chante chante {hero} a."),
      },
    },
    {
      id: "end-blank", scene: "blank-book", ending: true,
      text: L(
        "{hero} sourit et pose le crayon. « Je laisse la dernière page blanche. Demen, se pou tout moun : demain appartient à tout le monde. » Le livre frissonne de joie et remonte sur la plus haute étagère, prêt pour le prochain enfant. La mission est réussie. Et quelque part, dans une ville de demain, une rue porte désormais le nom de {hero}, l'enfant au talent pour {talent}.",
        "{hero} smiles and puts down the pencil. “I'll leave the last page blank. Demen, se pou tout moun: tomorrow belongs to everyone.” The book shivers with joy and climbs back onto the highest shelf, ready for the next child. The mission is a success. And somewhere, in a city of tomorrow, a street now bears the name of {hero}, the child with a gift for {talent}.",
        "{hero} souri e li depoze kreyon an. « M ap kite dènye paj la blan. Demen, se pou tout moun. » Liv la tranble ak kè kontan e li remonte sou pi wo etajè a, pare pou pwochen timoun nan. Misyon an reyisi. E yon kote, nan yon vil demen, gen yon lari ki pote non {hero} kounye a, timoun ki te gen talan pou {talent} an."
      ),
      echoes: {
        "c1:draw": L("Sur la grande place, les peintres ont gardé un mur libre, eux aussi.", "In the great square, the painters have kept a wall free too.", "Sou gwo plas la, pent yo kite yon mi vid tou."),
        "c1:sing": L("Et la chanson de {hero} s'arrête sur une note suspendue, en attendant la suite.", "And {hero}'s song pauses on a hanging note, waiting for what comes next.", "E chante {hero} a kanpe sou yon nòt k ap tann rès la."),
      },
    },
  ],
};
