import { L } from "@/lib/i18n/locales";
import type { Collection } from "./types";

export const COLLECTIONS: Collection[] = [
  {
    slug: "lakay", sortOrder: 1, name: "Lakay", color: "#E2BC7B", icon: "mango-tree",
    title: L("Famille, maison et lakou", "Family, home and lakou", "Fanmi, kay ak lakou"),
    description: L(
      "Les histoires qui naissent à la maison : la cour familiale, les grands-parents qui racontent, les arbres qui se souviennent.",
      "Stories born at home: the family yard, grandparents who tell tales, trees that remember.",
      "Istwa ki fèt lakay: lakou fanmi an, granmoun k ap rakonte, pyebwa ki sonje."
    ),
  },
  {
    slug: "lari", sortOrder: 2, name: "Lari", color: "#C8553D", icon: "taptap-street",
    title: L("Villes, rues, marchés et tap-taps", "Cities, streets, markets and tap-taps", "Vil, lari, mache ak taptap"),
    description: L(
      "La ville vibrante devient un terrain d'aventures : marchés enchantés, tap-taps qui volent, rues qui chantent.",
      "The vibrant city becomes an adventure ground: enchanted markets, flying tap-taps, singing streets.",
      "Vil la ki plen lavi tounen yon teren avanti: mache majik, taptap k ap vole, lari k ap chante."
    ),
  },
  {
    slug: "atelye", sortOrder: 3, name: "Atelye", color: "#B98F4E", icon: "noailles-workshop",
    title: L("Artisanat, création et invention", "Crafts, creation and invention", "Atizana, kreyasyon ak envansyon"),
    description: L(
      "Fer découpé, papier mâché, peinture : là où les mains des artisans donnent vie à l'impossible.",
      "Cut metal, papier-mâché, painting: where artisans' hands bring the impossible to life.",
      "Fè koupe, papye mache, penti: kote men atizan yo bay sa ki enposib lavi."
    ),
  },
  {
    slug: "te", sortOrder: 4, name: "Tè", color: "#3E8E4F", icon: "mountain-pines",
    title: L("Campagnes, montagnes et nature", "Countryside, mountains and nature", "Andeyò, mòn ak lanati"),
    description: L(
      "Mornes, rivières, jardins et forêts : la nature haïtienne comme un monde à explorer.",
      "Hills, rivers, gardens and forests: Haitian nature as a world to explore.",
      "Mòn, rivyè, jaden ak forè: lanati Ayiti tankou yon mond pou dekouvri."
    ),
    upcoming: [L("Le Jardin qui marchait sur les mornes", "The Garden That Walked the Hills", "Jaden ki te mache sou mòn yo")],
  },
  {
    slug: "lanme", sortOrder: 5, name: "Lanmè", color: "#2F6FB5", icon: "island",
    title: L("Océans et aventures marines", "Oceans and sea adventures", "Lanmè ak avanti sou dlo"),
    description: L(
      "Barques colorées, récifs, îles et coquillages qui parlent : la mer des Caraïbes comme horizon infini.",
      "Colorful boats, reefs, islands and talking shells: the Caribbean Sea as an endless horizon.",
      "Kannòt kolore, resif, zile ak kokiy ki pale: lanmè Karayib la tankou yon orizon san fen."
    ),
    upcoming: [L("La Barque qui parlait aux baleines", "The Boat That Spoke to Whales", "Kannòt ki te pale ak balèn yo")],
  },
  {
    slug: "rasin", sortOrder: 6, name: "Rasin", color: "#6950B5", icon: "citadel-mountain",
    title: L("Traditions, mémoire et légendes", "Traditions, memory and legends", "Tradisyon, memwa ak lejand"),
    description: L(
      "Les grands lieux de l'histoire et les traditions vivantes, racontés avec respect et émerveillement.",
      "Great places of history and living traditions, told with respect and wonder.",
      "Gwo kote istwa a ak tradisyon ki vivan, rakonte ak respè e ak bèl rèv."
    ),
  },
  {
    slug: "lalin", sortOrder: 7, name: "Lalin", color: "#8C77D1", icon: "moon-balcony",
    title: L("Étoiles, rêves et voyages fantastiques", "Stars, dreams and fantastic journeys", "Zetwal, rèv ak vwayaj fantastik"),
    description: L(
      "Quand la nuit tombe, les maisons grandissent et la Lune s'invite au balcon.",
      "When night falls, houses grow and the Moon comes to visit the balcony.",
      "Lè lannuit tonbe, kay yo grandi e Lalin vin vizite sou balkon an."
    ),
  },
  {
    slug: "demen", sortOrder: 8, name: "Demen", color: "#4A9B98", icon: "future-city",
    title: L("Science-fiction et Haïti futuriste", "Science fiction and a futuristic Haiti", "Syans-fiksyon ak Ayiti demen"),
    description: L(
      "Tap-taps solaires, jardins suspendus, villes inventées par les enfants : l'Haïti de demain s'écrit ici.",
      "Solar tap-taps, hanging gardens, cities invented by children: tomorrow's Haiti is written here.",
      "Taptap solè, jaden k ap pann, vil timoun yo envante: Ayiti demen ap ekri isit la."
    ),
  },
];
