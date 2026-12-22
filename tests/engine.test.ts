import { describe, expect, it } from "vitest";
import { SEED_STORIES } from "@/lib/content/stories";
import { CULTURE_ENTRIES } from "@/lib/content/culture";
import { storySchema } from "@/lib/content/schema";
import { assembleBook, computePath, pageText } from "@/lib/engine/assemble";
import { buildReferenceSheet, heroInputSchema } from "@/lib/engine/hero";
import { illustrationPrompt, stripName } from "@/lib/ai/image";
import { LOCALES } from "@/lib/i18n/locales";
import type { HeroInput } from "@/lib/content/types";

const hero: HeroInput = {
  name: "Naïka",
  age: 7,
  appearance: { skin: "#8D5A3B", hair: "puffs", hairColor: "#1B1210", outfit: "karabela", outfitColor: "#6950B5", accessory: "strawhat" },
  personality: "curious",
  talents: ["drawing"],
  companion: "zanzi",
};
const selections = { missionId: "", powerId: "fly", objectId: "lantern", placeId: "bassin-bleu" };

describe("catalogue initial", () => {
  it("contient huit aventures valides", () => {
    expect(SEED_STORIES).toHaveLength(8);
    for (const s of SEED_STORIES) {
      const r = storySchema.safeParse(s);
      expect(r.success, `${s.slug}: ${JSON.stringify(r.error?.issues)}`).toBe(true);
    }
  });

  it("est entièrement traduit en créole, français et anglais", () => {
    for (const s of SEED_STORIES) {
      for (const n of s.nodes) {
        if (n.isPlacePage) continue;
        for (const l of LOCALES) expect(n.text[l], `${s.slug}/${n.id}/${l}`).toBeTruthy();
      }
      for (const l of LOCALES) {
        expect(s.title[l]).toBeTruthy();
        expect(s.synopsis[l]).toBeTruthy();
      }
    }
  });

  it("référence uniquement des entrées culturelles existantes et sourcées", () => {
    for (const s of SEED_STORIES)
      for (const c of s.culture) {
        const entry = CULTURE_ENTRIES.find((e) => e.slug === c);
        expect(entry, c).toBeDefined();
        expect(entry!.sources.length).toBeGreaterThan(0);
      }
  });
});

describe("moteur d'assemblage", () => {
  for (const story of SEED_STORIES) {
    for (const length of ["short", "medium", "long"] as const) {
      for (const locale of LOCALES) {
        it(`${story.slug} — ${length} — ${locale}`, () => {
          const book = assembleBook({
            story, hero, locale, length,
            selections: { ...selections, missionId: story.missions[0].id },
            culture: CULTURE_ENTRIES,
          });
          // aucune variable non remplacée
          for (const p of book.pages) {
            expect(p.text).not.toMatch(/\{\w+\}/);
            expect(p.text).toContain(p.id === "place" ? "" : "");
          }
          // tous les chemins aboutissent à une fin, avec la bonne longueur
          const c1 = story.nodes.find((n) => n.choice?.key === "c1")!.choice!;
          const c2 = story.nodes.find((n) => n.choice?.key === "c2")!.choice!;
          for (const a of c1.options)
            for (const b of c2.options) {
              const decisions = { c1: a.id, c2: b.id };
              const path = computePath(book, decisions);
              const last = book.pages.find((p) => p.id === path[path.length - 1])!;
              expect(last.ending).toBe(true);
              const expected = { short: 7, medium: 8, long: 9 }[length];
              expect(path.length).toBe(expected);
              const finalText = pageText(last, decisions);
              expect(finalText.length).toBeGreaterThan(last.text.length);
              expect(finalText).not.toMatch(/\{\w+\}/);
            }
          expect(book.behindMagic.length).toBeGreaterThan(0);
          expect(book.pages.some((p) => p.text.includes("Naïka"))).toBe(true);
        });
      }
    }
  }

  it("s'arrête au premier choix non décidé", () => {
    const story = SEED_STORIES[0];
    const book = assembleBook({ story, hero, locale: "fr", length: "short", selections: { ...selections, missionId: "star" }, culture: CULTURE_ENTRIES });
    const path = computePath(book, {});
    expect(book.pages.find((p) => p.id === path[path.length - 1])!.choice).toBeDefined();
  });

  it("transmet la pose « en mouvement » des pages d'action au lecteur", () => {
    const story = SEED_STORIES.find((s) => s.slug === "la-grande-course-des-cerfs-volants")!;
    const book = assembleBook({ story, hero, locale: "fr", length: "long", selections: { ...selections, missionId: story.missions[0].id }, culture: CULTURE_ENTRIES });
    expect(book.pages.find((p) => p.id === "call")!.pose).toBe("move");
    expect(book.pages.find((p) => p.id === "open")!.pose).toBeUndefined();
    expect(book.pages.find((p) => p.id === "place")?.pose).toBeUndefined();
  });

  it("rejette une sélection invalide", () => {
    expect(() =>
      assembleBook({ story: SEED_STORIES[0], hero, locale: "fr", length: "short", selections: { ...selections, missionId: "nope" }, culture: [] })
    ).toThrow();
  });
});

describe("héros", () => {
  it("valide un prénom simple et refuse les données sensibles", () => {
    expect(heroInputSchema.safeParse(hero).success).toBe(true);
    expect(heroInputSchema.safeParse({ ...hero, name: "test@mail.com" }).success).toBe(false);
    // maquillage de jeu : facultatif, limité aux styles prévus, repris dans la fiche visuelle
    const painted = { ...hero, appearance: { ...hero.appearance, makeup: "stars" as const } };
    expect(heroInputSchema.safeParse(painted).success).toBe(true);
    expect(heroInputSchema.safeParse({ ...hero, appearance: { ...hero.appearance, makeup: "lipstick" } }).success).toBe(false);
    expect(buildReferenceSheet(painted).promptEn).toContain("carnival stars");
    expect(buildReferenceSheet(hero).promptEn).not.toContain("face paint");
    // le maquillage est réservé aux filles : retiré pour le garçon peint
    const boy = heroInputSchema.parse({ ...hero, appearance: { ...hero.appearance, figure: "boy", makeup: "stars" } });
    expect(boy.appearance.makeup).toBeUndefined();
    // coiffures propres à chaque figure : une coiffure de l'autre liste est remplacée par la plus proche
    expect(heroInputSchema.parse({ ...hero, appearance: { ...hero.appearance, figure: "boy", hair: "taper" } }).appearance.hair).toBe("taper");
    expect(heroInputSchema.parse({ ...hero, appearance: { ...hero.appearance, figure: "boy", hair: "puffs" } }).appearance.hair).toBe("coils");
    expect(heroInputSchema.parse({ ...hero, appearance: { ...hero.appearance, hair: "afroBig" } }).appearance.hair).toBe("afro");
    expect(buildReferenceSheet({ ...hero, appearance: { ...hero.appearance, figure: "boy" as const, makeup: "stars" as const } }).promptEn).not.toContain("face paint");
    // corpulence : facultative, limitée aux trois choix, reprise dans la fiche visuelle
    expect(heroInputSchema.safeParse({ ...hero, appearance: { ...hero.appearance, build: "round" } }).success).toBe(true);
    expect(heroInputSchema.safeParse({ ...hero, appearance: { ...hero.appearance, build: "huge" } }).success).toBe(false);
    expect(buildReferenceSheet({ ...hero, appearance: { ...hero.appearance, build: "slim" as const } }).promptEn).toContain("slim build");
    expect(heroInputSchema.safeParse({ ...hero, name: "0601020304" }).success).toBe(false);
  });
  it("produit une fiche de référence visuelle stable", () => {
    const a = buildReferenceSheet(hero);
    const b = buildReferenceSheet(hero);
    expect(a).toEqual(b);
    expect(a.promptEn).toContain("two afro puffs");
    expect(a.promptEn).toContain("Zanzi");
    expect(a.version).toBe(2);
    expect(a.promptEn).not.toContain("Naïka"); // la description visuelle ne contient pas le prénom
  });
});

describe("illustrations : aucune donnée personnelle envoyée", () => {
  it("retire le prénom du texte, quelle que soit la casse, sans toucher aux autres mots", () => {
    expect(stripName("Naïka monte. NAÏKA rit, naïka chante.", "Naïka")).toBe("the hero monte. the hero rit, the hero chante.");
    expect(stripName("Lea et Leandre", "Lea")).toBe("the hero et Leandre");
    expect(stripName("Jean-Paul (a.k.a. J.P.) arrive", "J.P.")).toBe("Jean-Paul (a.k.a. the hero) arrive");
  });
  it("le prompt d'image décrit le héros sans son prénom", () => {
    const prompt = illustrationPrompt({ hero, scene: "taptap-sky", pageText: "Naïka grimpe dans le tap-tap avec Zanzi." });
    expect(prompt).not.toMatch(/naïka/i);
    expect(prompt).toContain("7-year-old");
    expect(prompt).toContain("tap-tap");
  });
});
