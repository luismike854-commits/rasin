import type { Locale } from "./locales";
import fr, { type Dict } from "./dictionaries/fr";
import en from "./dictionaries/en";
import ht from "./dictionaries/ht";

export const DICTIONARIES: Record<Locale, Dict> = { fr, en, ht };
export function getDict(locale: Locale): Dict {
  return DICTIONARIES[locale];
}
export type { Dict };

/** Libellés du lecteur : la barre d'outils suit la langue de l'interface, le contenu du livre suit la langue du livre. */
const BOOK_CONTENT_KEYS = ["cover", "page", "choose", "theEnd", "behindMagic", "sources", "toVerify", "validated", "restart", "invented", "real"] as const;
export function bookLabels(ui: Dict["reader"], bookLocale: Locale): Dict["reader"] {
  const book = getDict(bookLocale).reader;
  const out = { ...ui };
  for (const k of BOOK_CONTENT_KEYS) (out as Record<string, unknown>)[k] = book[k];
  return out;
}
