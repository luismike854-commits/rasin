/**
 * Langues prises en charge. Pour ajouter une langue :
 *  1. ajouter son code ici et dans LOCALE_META ;
 *  2. créer son dictionnaire dans src/lib/i18n/dictionaries ;
 *  3. traduire les contenus (les textes manquants retombent sur le français).
 */
export const LOCALES = ["ht", "fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "fr";
export const FALLBACK_LOCALE: Locale = "fr";
export const LOCALE_COOKIE = "revora_locale";

export const LOCALE_META: Record<Locale, { label: string; short: string; htmlLang: string; speechLang: string }> = {
  ht: { label: "Kreyòl ayisyen", short: "KR", htmlLang: "ht", speechLang: "ht-HT" },
  fr: { label: "Français", short: "FR", htmlLang: "fr", speechLang: "fr-FR" },
  en: { label: "English", short: "EN", htmlLang: "en", speechLang: "en-US" },
};

export function isLocale(v: unknown): v is Locale {
  return typeof v === "string" && (LOCALES as readonly string[]).includes(v);
}

/** Texte localisé : le français est obligatoire (langue de référence), les autres sont recommandées. */
export type LText = { fr: string } & Partial<Record<Locale, string>>;

export function tr(text: LText | undefined | null, locale: Locale): string {
  if (!text) return "";
  return text[locale] ?? text[FALLBACK_LOCALE] ?? "";
}

/** Raccourci d'écriture : L(fr, en, ht). */
export function L(fr: string, en: string, ht: string): LText {
  return { fr, en, ht };
}
