import { L, type LText } from "@/lib/i18n/locales";

/** Valeurs initiales des formules — modifiables ensuite depuis l'administration (table `plans`). */
export const SEED_PLANS: {
  code: string; sort_order: number; price_cents: number; interval: "month" | null; monthly_credits: number; signup_credits: number; max_children: number;
  data: { name: LText; description: LText; features: LText[]; pdfExport: boolean; aiIllustrations: boolean };
}[] = [
  {
    code: "decouverte", sort_order: 1, price_cents: 0, interval: null, monthly_credits: 0, signup_credits: 0, max_children: 1,
    data: {
      name: L("Découverte", "Discovery", "Dekouvèt"),
      description: L("Une première histoire offerte pour entrer dans l'univers RÈVORA.", "A first story on us, to step into the RÈVORA universe.", "Yon premye istwa gratis pou antre nan linivè RÈVORA."),
      features: [
        L("1 histoire personnalisée offerte", "1 free personalized story", "1 istwa pèsonalize gratis"),
        L("1 profil enfant", "1 child profile", "1 pwofil timoun"),
        L("Lecture en 3 langues", "Reading in 3 languages", "Lekti nan 3 lang"),
        L("Crédits supplémentaires à l'unité", "Extra credits à la carte", "Kredi anplis a la kat"),
      ],
      pdfExport: false, aiIllustrations: false,
    },
  },
  {
    code: "reveur", sort_order: 2, price_cents: 999, interval: "month", monthly_credits: 12, signup_credits: 0, max_children: 1,
    data: {
      name: L("Rêveur", "Dreamer", "Rèvè"),
      description: L("Pour un enfant qui veut une nouvelle aventure chaque semaine.", "For a child who wants a new adventure every week.", "Pou yon timoun ki vle yon nouvo avanti chak semèn."),
      features: [
        L("12 crédits par mois (≈ 6 livres)", "12 credits per month (≈ 6 books)", "12 kredi pa mwa (≈ 6 liv)"),
        L("1 profil enfant", "1 child profile", "1 pwofil timoun"),
        L("Export PDF inclus", "PDF export included", "Ekspòtasyon PDF ladan l"),
        L("Tout le catalogue", "The whole catalog", "Tout katalòg la"),
      ],
      pdfExport: true, aiIllustrations: false,
    },
  },
  {
    code: "famille", sort_order: 3, price_cents: 1999, interval: "month", monthly_credits: 30, signup_credits: 0, max_children: 5,
    data: {
      name: L("Famille", "Family", "Fanmi"),
      description: L("Toute la fratrie, tous les cousins, toutes les aventures.", "All the siblings, all the cousins, all the adventures.", "Tout frè ak sè yo, tout kouzen yo, tout avanti yo."),
      features: [
        L("30 crédits par mois (≈ 15 livres)", "30 credits per month (≈ 15 books)", "30 kredi pa mwa (≈ 15 liv)"),
        L("Jusqu'à 5 profils enfants", "Up to 5 child profiles", "Jiska 5 pwofil timoun"),
        L("Export PDF inclus", "PDF export included", "Ekspòtasyon PDF ladan l"),
        L("Illustrations IA (si activées)", "AI illustrations (when enabled)", "Ilistrasyon IA (si yo aktive)"),
      ],
      pdfExport: true, aiIllustrations: true,
    },
  },
];

export const SEED_CREDIT_PACKS = [
  { code: "pack-10", credits: 10, price_cents: 499 },
  { code: "pack-30", credits: 30, price_cents: 1199 },
];

export const PDF_EXPORT_CREDIT_COST = 1;
