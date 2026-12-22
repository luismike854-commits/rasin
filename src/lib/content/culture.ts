import { L } from "@/lib/i18n/locales";
import type { CultureEntry } from "./types";

/**
 * Base documentaire culturelle de « Derrière la magie ».
 *
 * Règles éditoriales :
 *  - uniquement des faits réels, formulés pour les enfants ;
 *  - chaque entrée cite au moins une source consultable ;
 *  - chaque entrée est importée avec le statut « à vérifier » : un·e éditeur·rice doit la
 *    valider depuis l'administration avant le lancement commercial (cf. docs/CULTURAL_REVIEW.md).
 *  - l'IA n'invente jamais ces textes : elle ne peut que sélectionner des entrées existantes.
 */
export const CULTURE_ENTRIES: CultureEntry[] = [
  {
    slug: "taptap",
    title: L("Le vrai tap-tap", "The real tap-tap", "Vrè taptap la"),
    body: L(
      "Le tap-tap est un transport collectif très utilisé en Haïti : souvent un pick-up ou un bus aménagé, que les passagers partagent pour aller au travail, à l'école ou au marché. Les tap-taps sont célèbres pour leurs peintures éclatantes, leurs motifs et les phrases ou noms écrits sur la carrosserie : chacun est une petite œuvre d'art qui roule. On dit que leur nom vient du « tap-tap » que font les passagers en tapant sur la carrosserie pour demander l'arrêt.",
      "The tap-tap is a shared ride widely used in Haiti: often a converted pickup truck or bus that passengers share to get to work, school or the market. Tap-taps are famous for their dazzling paintings, patterns and the names or phrases written on their bodies: each one is a small rolling work of art. Their name is said to come from the “tap-tap” passengers make by knocking on the vehicle to ask to stop.",
      "Taptap se yon transpò anpil moun itilize ann Ayiti: souvan se yon pikòp oswa yon bis yo ranje, pasaje yo pataje pou y al travay, lekòl oswa nan mache. Taptap yo popilè pou bèl penti klere yo, desen yo ak non oswa fraz yo ekri sou kò machin nan: chak taptap se yon ti zèv atis k ap woule. Yo di non an soti nan « tap tap » pasaje yo fè lè yo frape kò machin nan pou mande l kanpe."
    ),
    sources: [
      { label: "Tap tap (Haïti)", publisher: "Wikipédia", url: "https://fr.wikipedia.org/wiki/Tap-tap" },
      { label: "Haitian tap-tap art — collections and exhibitions", publisher: "Smithsonian / musées d'art populaire (à préciser par l'équipe éditoriale)" },
    ],
  },
  {
    slug: "citadelle",
    title: L("La Citadelle Laferrière", "The Citadelle Laferrière", "Sitadèl Laferyè"),
    body: L(
      "La Citadelle Laferrière est une immense forteresse construite au début du XIXe siècle, après l'indépendance d'Haïti, au sommet d'une montagne près de Milot, dans le nord du pays. Elle devait protéger la jeune nation. Avec le palais Sans-Souci et le site des Ramiers, elle fait partie d'un Parc national historique inscrit au patrimoine mondial de l'UNESCO depuis 1982. On peut encore y voir des canons et des piles de boulets.",
      "The Citadelle Laferrière is a huge fortress built in the early 19th century, after Haiti's independence, on top of a mountain near Milot in the north of the country. It was meant to protect the young nation. Together with the Sans-Souci Palace and the Ramiers site, it is part of a National History Park listed as a UNESCO World Heritage Site since 1982. Cannons and piles of cannonballs can still be seen there.",
      "Sitadèl Laferyè se yon gwo fòterès yo te bati nan kòmansman 19yèm syèk la, apre endepandans Ayiti, sou tèt yon mòn toupre Milo, nan Nò peyi a. Li te la pou pwoteje jèn nasyon an. Ansanm ak palè Sansousi ak sit Ramye yo, li fè pati yon Pak nasyonal istorik ki sou lis eritaj mondyal UNESCO depi 1982. Ou ka toujou wè kanon ak pil boulèt kanon ladan l."
    ),
    sources: [
      { label: "National History Park – Citadel, Sans Souci, Ramiers", publisher: "UNESCO World Heritage Centre", url: "https://whc.unesco.org/en/list/180" },
    ],
  },
  {
    slug: "independance",
    title: L("1804, l'indépendance", "1804, independence", "1804, endepandans"),
    body: L(
      "Le 1er janvier 1804, Haïti proclame son indépendance. Elle devient le premier pays du monde fondé à la suite d'une révolte victorieuse de personnes réduites en esclavage, et la première république noire indépendante. Chaque 1er janvier, les familles haïtiennes célèbrent cette date, souvent en partageant une soupe joumou, la soupe au giraumon.",
      "On January 1, 1804, Haiti declared its independence. It became the first country in the world founded after a victorious revolt of enslaved people, and the first independent Black republic. Every January 1st, Haitian families celebrate this date, often by sharing soup joumou, a pumpkin soup.",
      "1ye janvye 1804, Ayiti pwoklame endepandans li. Li vin premye peyi nan lemonn ki fèt apre yon revòlt moun yo te mete nan esklavaj te genyen, e premye repiblik nwa endepandan. Chak 1ye janvye, fanmi ayisyen yo fete dat sa a, souvan yo pataje yon bon soup joumou."
    ),
    sources: [
      { label: "Haitian Revolution", publisher: "Encyclopaedia Britannica", url: "https://www.britannica.com/topic/Haitian-Revolution" },
      { label: "Tradition of Joumou soup (inscrite en 2021)", publisher: "UNESCO — Patrimoine culturel immatériel", url: "https://ich.unesco.org/en/RL/celebration-of-haitian-independence-soup-joumou-01868" },
    ],
  },
  {
    slug: "mango",
    title: L("Les manguiers d'Haïti", "The mango trees of Haiti", "Pye mango Ayiti yo"),
    body: L(
      "Le manguier est l'un des arbres les plus aimés d'Haïti. Il donne de l'ombre aux cours et aux places, et ses fruits sont partagés en famille pendant la saison des mangues. Il existe de nombreuses variétés ; la plus connue, la mangue « Francis » (ou Madan Francis), est cultivée en Haïti et exportée dans d'autres pays.",
      "The mango tree is one of the most loved trees in Haiti. It gives shade to yards and squares, and its fruit is shared among families during mango season. There are many varieties; the best known, the “Francis” mango (or Madan Francis), is grown in Haiti and exported to other countries.",
      "Pye mango se youn nan pyebwa moun renmen plis ann Ayiti. Li bay lonbraj nan lakou ak sou plas yo, e fanmi yo pataje fwi li yo pandan sezon mango. Gen anpil kalite mango; sa ki pi popilè a, mango Fransik (Madan Fransik), pouse ann Ayiti e yo voye l vann nan lòt peyi."
    ),
    sources: [{ label: "Mangifera indica – Francis mango", publisher: "Wikipédia (fiches variétés de mangues)", url: "https://en.wikipedia.org/wiki/Francis_(mango)" }],
  },
  {
    slug: "lakou",
    title: L("Le lakou", "The lakou", "Lakou a"),
    body: L(
      "En Haïti, le lakou est une cour partagée par plusieurs maisons d'une même famille élargie. Les enfants y jouent, les adultes y travaillent et s'entraident, et les anciens y transmettent les histoires et les savoirs. Le lakou est un symbole de solidarité et de mémoire familiale.",
      "In Haiti, the lakou is a yard shared by several houses of the same extended family. Children play there, adults work and help each other, and elders pass on stories and knowledge. The lakou is a symbol of solidarity and family memory.",
      "Ann Ayiti, lakou se yon lakou plizyè kay nan menm gwo fanmi an pataje. Timoun jwe ladan l, granmoun travay e ede youn lòt, e ansyen yo transmèt istwa ak konesans yo. Lakou a se yon senbòl solidarite ak memwa fanmi."
    ),
    sources: [{ label: "Lakou (Haïti)", publisher: "Wikipédia", url: "https://fr.wikipedia.org/wiki/Lakou" }],
  },
  {
    slug: "krik-krak",
    title: L("Krik ? Krak !", "Krik? Krak!", "Krik? Krak!"),
    body: L(
      "En Haïti, les contes commencent souvent par un petit dialogue : le conteur demande « Krik ? » et le public répond « Krak ! » pour montrer qu'il est prêt à écouter. Les veillées de contes, avec des personnages célèbres comme Bouki et Ti Malis, font partie d'une tradition orale très vivante.",
      "In Haiti, tales often begin with a little exchange: the storyteller asks “Krik?” and the audience answers “Krak!” to show they are ready to listen. Storytelling evenings, with famous characters like Bouki and Ti Malis, are part of a very lively oral tradition.",
      "Ann Ayiti, kont yo konn kòmanse ak yon ti dyalòg: moun k ap rakonte a mande « Krik? », piblik la reponn « Krak! » pou montre yo pare pou koute. Sware kont yo, ak pèsonaj popilè tankou Bouki ak Ti Malis, fè pati yon tradisyon oral ki vivan anpil."
    ),
    sources: [{ label: "Haitian folklore — Bouki and Ti Malice", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Haitian_folklore" }],
  },
  {
    slug: "proverbs",
    title: L("Les proverbes haïtiens", "Haitian proverbs", "Pwovèb ayisyen yo"),
    body: L(
      "Les proverbes (pwovèb) sont une sagesse populaire transmise de génération en génération en créole. Quelques exemples : « Dèyè mòn gen mòn » (derrière les montagnes, il y a des montagnes : après un défi en vient un autre), « Men anpil, chay pa lou » (avec beaucoup de mains, la charge n'est pas lourde) et « Piti piti zwazo fè nich li » (petit à petit, l'oiseau fait son nid).",
      "Proverbs (pwovèb) are folk wisdom passed down from generation to generation in Creole. A few examples: “Dèyè mòn gen mòn” (beyond the mountains, there are more mountains: after one challenge comes another), “Men anpil, chay pa lou” (many hands make the load light) and “Piti piti zwazo fè nich li” (little by little, the bird builds its nest).",
      "Pwovèb se sajès pèp la ki pase de jenerasyon an jenerasyon an kreyòl. Kèk egzanp: « Dèyè mòn gen mòn », « Men anpil, chay pa lou » ak « Piti piti zwazo fè nich li »."
    ),
    sources: [{ label: "Haitian Creole proverbs", publisher: "Wikiquote / recueils de proverbes haïtiens (à préciser)", url: "https://en.wikiquote.org/wiki/Haitian_proverbs" }],
  },
  {
    slug: "noailles-metal",
    title: L("Le fer découpé de Noailles", "The cut metal art of Noailles", "Fè koupe Noay"),
    body: L(
      "À Noailles, un quartier de Croix-des-Bouquets près de Port-au-Prince, des artisans transforment de vieux fûts de métal en sculptures. Ils les ouvrent, les aplatissent, puis découpent et martèlent le métal pour créer des oiseaux, des arbres de vie, des sirènes et des soleils. Cet art du « fer découpé » s'est développé au milieu du XXe siècle, notamment grâce à l'artiste Georges Liautaud.",
      "In Noailles, a neighborhood of Croix-des-Bouquets near Port-au-Prince, artisans turn old metal drums into sculptures. They open them, flatten them, then cut and hammer the metal to create birds, trees of life, mermaids and suns. This “cut metal” art developed in the mid-20th century, notably thanks to the artist Georges Liautaud.",
      "Nan Noay, yon katye Kwadebouke toupre Pòtoprens, atizan yo fè bèl eskilti ak vye dram metal. Yo ouvri yo, yo plati yo, apre sa yo koupe e yo frape metal la pou fè zwazo, pyebwa lavi, sirèn ak solèy. Atizay « fè koupe » sa a te devlope nan mitan 20yèm syèk la, sitou gras ak atis Georges Liautaud."
    ),
    sources: [
      { label: "Georges Liautaud", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Georges_Liautaud" },
      { label: "Croix-des-Bouquets", publisher: "Wikipédia", url: "https://fr.wikipedia.org/wiki/Croix-des-Bouquets" },
    ],
  },
  {
    slug: "gingerbread",
    title: L("Les maisons Gingerbread", "The Gingerbread houses", "Kay Gingerbread yo"),
    body: L(
      "Les maisons « Gingerbread » de Port-au-Prince ont été construites surtout à la fin du XIXe et au début du XXe siècle, dans des quartiers comme Pacot, Bois-Verna ou Turgeau. On les reconnaît à leurs toits pointus, leurs grandes vérandas, leurs hautes portes et leurs dentelles de bois découpé. Elles étaient pensées pour la chaleur : l'air y circule bien. Après le séisme de 2010, de nombreuses associations ont travaillé à les protéger.",
      "The “Gingerbread” houses of Port-au-Prince were mostly built in the late 19th and early 20th centuries, in neighborhoods such as Pacot, Bois-Verna and Turgeau. You can recognize them by their pointed roofs, wide verandas, tall doors and lace-like cut wood trims. They were designed for the heat: air flows easily through them. After the 2010 earthquake, many organizations worked to protect them.",
      "Kay « Gingerbread » Pòtoprens yo te bati sitou nan fen 19yèm syèk la ak kòmansman 20yèm syèk la, nan katye tankou Pakò, Bwa Vèna oswa Tigo. Ou rekonèt yo ak twati pwenti yo, gwo galri yo, pòt wo yo ak dantèl bwa koupe yo. Yo te fèt pou chalè a: van pase byen ladan yo. Apre tranblemanntè 2010 la, anpil asosyasyon travay pou pwoteje yo."
    ),
    sources: [
      { label: "Gingerbread Houses of Port-au-Prince", publisher: "World Monuments Fund", url: "https://www.wmf.org/projects/gingerbread-houses" },
      { label: "Architecture gingerbread", publisher: "Wikipédia", url: "https://fr.wikipedia.org/wiki/Maison_gingerbread" },
    ],
  },
  {
    slug: "kites",
    title: L("Les cerfs-volants (kap)", "Kites (kap)", "Kap ak sèvolan"),
    body: L(
      "En Haïti, les cerfs-volants, appelés « kap » ou « sèvolan », sont un grand jeu d'enfance, très populaire autour de la période de Pâques. Les enfants les fabriquent souvent eux-mêmes avec des baguettes de bois léger, du papier coloré, de la ficelle et une longue queue en tissu ou en papier.",
      "In Haiti, kites, called “kap” or “sèvolan”, are a favorite childhood game, especially popular around Easter time. Children often make them themselves with light wooden sticks, colored paper, string and a long tail of fabric or paper.",
      "Ann Ayiti, kap oswa sèvolan se yon gwo jwèt timoun, sitou nan epòk Pak. Timoun yo konn fè yo poukont yo ak ti baton bwa lejè, papye koulè, fil ak yon long ke an twal oswa an papye."
    ),
    sources: [{ label: "Kite flying traditions in the Caribbean", publisher: "Source à préciser par l'équipe éditoriale" }],
  },
  {
    slug: "konpa",
    title: L("Le konpa", "Konpa music", "Konpa"),
    body: L(
      "Le konpa (ou compas direct) est un style de musique et de danse haïtien très populaire, né dans les années 1950. Le musicien Nemours Jean-Baptiste est considéré comme l'un de ses créateurs. Aujourd'hui, on danse le konpa en Haïti et dans toute la diaspora, en famille comme dans les fêtes.",
      "Konpa (or compas direct) is a very popular Haitian style of music and dance, born in the 1950s. The musician Nemours Jean-Baptiste is considered one of its creators. Today people dance konpa in Haiti and across the diaspora, with family and at parties.",
      "Konpa (oswa konpa dirèk) se yon stil mizik ak dans ayisyen ki popilè anpil, ki te fèt nan ane 1950 yo. Yo konsidere mizisyen Nemours Jean-Baptiste kòm youn nan moun ki te kreye l. Jodi a, moun danse konpa ann Ayiti ak nan tout dyaspora a, an fanmi kou nan fèt."
    ),
    sources: [{ label: "Compas", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Compas" }],
  },
  {
    slug: "dodo-titit",
    title: L("« Dodo titit », une berceuse", "“Dodo titit”, a lullaby", "« Dodo titit », yon chante dodo"),
    body: L(
      "« Dodo titit » est l'une des berceuses traditionnelles les plus connues d'Haïti. Elle est chantée en créole par les parents et les grands-parents pour endormir les tout-petits, et se transmet de bouche à oreille depuis des générations.",
      "“Dodo titit” is one of the best-known traditional lullabies of Haiti. It is sung in Creole by parents and grandparents to put little ones to sleep, and has been passed on by word of mouth for generations.",
      "« Dodo titit » se youn nan chante dodo tradisyonèl ki pi popilè ann Ayiti. Paran ak granparan chante l an kreyòl pou fè ti moun yo dòmi, e li pase de bouch an zòrèy depi plizyè jenerasyon."
    ),
    sources: [{ label: "Chansons traditionnelles haïtiennes — recueil à préciser par l'équipe éditoriale" }],
  },
  {
    slug: "kreyol",
    title: L("Le créole haïtien", "Haitian Creole", "Kreyòl ayisyen"),
    body: L(
      "Le créole haïtien (kreyòl ayisyen) est la langue parlée par toute la population d'Haïti. Depuis la Constitution de 1987, le créole et le français sont les deux langues officielles du pays. Le créole a une orthographe officielle et une riche littérature : contes, poèmes, chansons et romans.",
      "Haitian Creole (kreyòl ayisyen) is the language spoken by the entire population of Haiti. Since the 1987 Constitution, Creole and French have been the country's two official languages. Creole has an official spelling system and a rich literature: tales, poems, songs and novels.",
      "Kreyòl ayisyen se lang tout pèp ayisyen an pale. Depi Konstitisyon 1987 la, kreyòl ak franse se de lang ofisyèl peyi a. Kreyòl gen yon òtograf ofisyèl ak yon bèl literati: kont, powèm, chante ak woman."
    ),
    sources: [
      { label: "Haitian Creole", publisher: "Encyclopaedia Britannica", url: "https://www.britannica.com/topic/Haitian-Creole" },
      { label: "Akademi Kreyòl Ayisyen", publisher: "AKA", url: "https://akademikreyol.org" },
    ],
  },
  {
    slug: "centre-art",
    title: L("La peinture haïtienne et le Centre d'Art", "Haitian painting and the Centre d'Art", "Penti ayisyen ak Sant Da"),
    body: L(
      "La peinture haïtienne est connue dans le monde entier pour ses couleurs vives, ses scènes de marché, de campagne et de rêve. En 1944, le Centre d'Art a ouvert à Port-au-Prince : il a aidé de nombreux artistes à se former, à exposer et à faire connaître l'art haïtien à l'international. Il existe toujours aujourd'hui.",
      "Haitian painting is known around the world for its bright colors and its scenes of markets, countryside and dreams. In 1944, the Centre d'Art opened in Port-au-Prince: it helped many artists train, exhibit and make Haitian art known internationally. It still exists today.",
      "Penti ayisyen popilè nan lemonn antye pou koulè klere li yo, ak sèn mache, andeyò ak rèv. An 1944, Sant Da a te louvri Pòtoprens: li te ede anpil atis aprann, ekspoze e fè lemonn konnen atizay ayisyen. Li la toujou jodi a."
    ),
    sources: [{ label: "Le Centre d'Art", publisher: "Le Centre d'Art (site officiel)", url: "https://www.lecentredart.org" }],
  },
  {
    slug: "bassin-bleu",
    title: L("Bassin Bleu", "Bassin Bleu", "Basen Ble"),
    body: L(
      "Bassin Bleu est un ensemble de bassins naturels reliés par des cascades, dans les montagnes près de Jacmel, dans le sud-est d'Haïti. Son eau d'un bleu turquoise en fait l'un des sites naturels les plus célèbres du pays.",
      "Bassin Bleu is a series of natural pools linked by waterfalls, in the mountains near Jacmel in southeastern Haiti. Its turquoise-blue water makes it one of the country's most famous natural sites.",
      "Basen Ble se yon seri basen natirèl kaskad yo konekte, nan mòn toupre Jakmèl, nan Sidès Ayiti. Dlo ble tikwaz li fè l tounen youn nan kote natirèl ki pi popilè nan peyi a."
    ),
    sources: [{ label: "Bassin Bleu", publisher: "Wikipédia", url: "https://fr.wikipedia.org/wiki/Bassin_Bleu" }],
  },
  {
    slug: "marche-en-fer",
    title: L("Le Marché en Fer", "The Iron Market", "Mache an Fè"),
    body: L(
      "Le Marché en Fer (Mache an Fè) est un grand marché couvert de Port-au-Prince, reconnaissable à sa structure métallique rouge et verte et à ses tours. Inauguré en 1891, il a été gravement endommagé par le séisme de 2010, puis restauré et rouvert en 2011. On y trouve de la nourriture, de l'artisanat et des œuvres d'art.",
      "The Iron Market (Mache an Fè) is a large covered market in Port-au-Prince, recognizable by its red and green metal structure and its towers. Opened in 1891, it was badly damaged by the 2010 earthquake, then restored and reopened in 2011. It sells food, crafts and artworks.",
      "Mache an Fè se yon gwo mache kouvri Pòtoprens, ou rekonèt li ak estrikti metal wouj e vèt li ak tou li yo. Yo te inogire l an 1891; tranblemanntè 2010 la te kraze l anpil, apre sa yo te repare l e li te relouvri an 2011. Ou jwenn manje, atizana ak zèv atis ladan l."
    ),
    sources: [{ label: "Iron Market", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Iron_Market" }],
  },
  {
    slug: "massif-selle",
    title: L("Le massif de la Selle", "The Massif de la Selle", "Mòn La Sèl"),
    body: L(
      "Le massif de la Selle est une chaîne de montagnes du sud-est d'Haïti. Son sommet, le pic la Selle, est le point le plus élevé du pays, à environ 2 680 mètres d'altitude. On y trouve des forêts de pins et un climat beaucoup plus frais que sur la côte.",
      "The Massif de la Selle is a mountain range in southeastern Haiti. Its summit, Pic la Selle, is the highest point in the country, at about 2,680 meters (8,790 feet). It has pine forests and a much cooler climate than the coast.",
      "Mòn La Sèl se yon chèn mòn nan Sidès Ayiti. Tèt li, Pik La Sèl, se pi wo pwen nan peyi a, apeprè 2 680 mèt wotè. Gen forè pen e li fè pi fre pase bò lanmè."
    ),
    sources: [{ label: "Pic la Selle", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Pic_la_Selle" }],
  },
  {
    slug: "jacmel-masks",
    title: L("Les masques du carnaval de Jacmel", "The carnival masks of Jacmel", "Mask kanaval Jakmèl yo"),
    body: L(
      "Jacmel, ville du sud-est d'Haïti, est réputée pour ses artistes et son carnaval. Les artisans y fabriquent de grands masques en papier mâché, peints de couleurs vives, qui représentent des animaux, des personnages imaginaires ou des figures de l'histoire et des contes.",
      "Jacmel, a town in southeastern Haiti, is famous for its artists and its carnival. Artisans make large papier-mâché masks there, painted in bright colors, representing animals, imaginary characters, or figures from history and folktales.",
      "Jakmèl, yon vil nan Sidès Ayiti, popilè pou atis li yo ak kanaval li. Atizan yo fè gwo mask an papye mache, pentire ak koulè klere, ki reprezante bèt, pèsonaj imajinè oswa figi nan istwa ak nan kont."
    ),
    sources: [{ label: "Jacmel", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Jacmel" }],
  },
  {
    slug: "ile-a-vache",
    title: L("Île-à-Vache", "Île-à-Vache", "Ilavach"),
    body: L(
      "Île-à-Vache est une île située au large de la côte sud d'Haïti, près des Cayes. Ses habitants vivent surtout de la pêche et de l'agriculture. L'île est connue pour ses plages, ses cocotiers et ses barques de pêcheurs.",
      "Île-à-Vache is an island off the south coast of Haiti, near Les Cayes. Its inhabitants live mainly from fishing and farming. The island is known for its beaches, coconut palms and fishing boats.",
      "Ilavach se yon zile bò kòt Sid Ayiti, toupre Okay. Moun ki rete la viv sitou ak lapèch ak agrikilti. Zile a popilè pou plaj li yo, pye kokoye li yo ak kannòt pechè yo."
    ),
    sources: [{ label: "Île-à-Vache", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/%C3%8Ele-%C3%A0-Vache" }],
  },
  {
    slug: "etang-saumatre",
    title: L("L'Étang Saumâtre", "Étang Saumâtre", "Letan Somat"),
    body: L(
      "L'Étang Saumâtre, aussi appelé lac Azuéi, est le plus grand lac d'Haïti, près de la frontière avec la République dominicaine. Son eau est légèrement salée. Il abrite des flamants roses et des crocodiles américains, des animaux sauvages qu'il faut observer de loin et protéger.",
      "Étang Saumâtre, also called Lake Azuéi, is the largest lake in Haiti, near the border with the Dominican Republic. Its water is slightly salty. It is home to pink flamingos and American crocodiles, wild animals that should be watched from a distance and protected.",
      "Letan Somat, yo rele l lak Azuéi tou, se pi gwo lak Ayiti, toupre fwontyè ak Repiblik Dominikèn. Dlo li yon ti jan sale. Gen flamingo woz ak kwokodil ameriken ladan l, bèt sovaj nou dwe gade de lwen e pwoteje."
    ),
    sources: [{ label: "Étang Saumâtre", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/%C3%89tang_Saum%C3%A2tre" }],
  },
  {
    slug: "tortues-marines",
    title: L("Les tortues de mer", "Sea turtles", "Karèt ak tòti lanmè"),
    body: L(
      "Plusieurs espèces de tortues marines vivent dans la mer des Caraïbes, autour d'Haïti. Parmi elles, la tortue imbriquée, appelée « caret » en français et « karèt » en créole, se reconnaît à son bec pointu et à sa carapace aux écailles qui se chevauchent. Elle vit près des récifs de corail et se nourrit surtout d'éponges. Elle est aujourd'hui en danger critique d'extinction : il faut la protéger.",
      "Several species of sea turtles live in the Caribbean Sea around Haiti. Among them, the hawksbill turtle, called “caret” in French and “karèt” in Creole, can be recognized by its pointed beak and its shell of overlapping scales. It lives near coral reefs and feeds mainly on sponges. Today it is critically endangered and needs to be protected.",
      "Plizyè kalite tòti lanmè viv nan lanmè Karayib la, toutotou Ayiti. Pami yo, gen karèt la (« caret » an franse), ou rekonèt li ak bèk pwenti li ak kapral li ki gen kal ki monte youn sou lòt. Li viv toupre resif koray yo e li manje sitou eponj. Jodi a, li an gwo danje pou l disparèt: fò nou pwoteje l."
    ),
    sources: [
      { label: "Tortue imbriquée", publisher: "Wikipédia", url: "https://fr.wikipedia.org/wiki/Tortue_imbriqu%C3%A9e" },
      { label: "Hawksbill sea turtle", publisher: "Wikipedia", url: "https://en.wikipedia.org/wiki/Hawksbill_sea_turtle" },
    ],
  },
];

export function cultureBySlug(slug: string): CultureEntry | undefined {
  return CULTURE_ENTRIES.find((c) => c.slug === slug);
}
