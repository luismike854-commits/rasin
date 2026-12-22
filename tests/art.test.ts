import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ACCESSORIES, BOY_HAIR_STYLES, HAIR_STYLES, OUTFITS, SKIN_TONES } from "@/lib/content/options";
import { PAINTED_COMPANIONS, PAINTED_COVERS, PAINTED_OBJECTS, PAINTED_SCENES, STORY_PAINTED_SCENES, paintedHeroLayers, paintedHeroLayerSpecs } from "@/lib/content/art";
import { BOY_ACCESSORY_OFFSETS } from "@/lib/content/boy-offsets";

const pub = (src: string) => join(process.cwd(), "public", src);

describe("illustrations peintes", () => {
  it("chaque combinaison du créateur a ses calques peints", () => {
    for (const skin of [...SKIN_TONES, "#7A4A30"]) for (const hair of HAIR_STYLES) for (const outfit of OUTFITS) for (const acc of ACCESSORIES) {
      const layers = paintedHeroLayers({ skin, hair: hair.id, hairColor: "#1B1210", outfit: outfit.id, outfitColor: "#6950B5", accessory: acc.id });
      expect(layers.length).toBeGreaterThanOrEqual(2);
      for (const l of layers) expect(existsSync(pub(l)), l).toBe(true);
    }
  });

  it("chaque corpulence et chaque coiffure ont leurs images peintes, fille et garçon, dans les deux poses", () => {
    for (const build of ["slim", "medium", "round"] as const) for (const skin of SKIN_TONES) for (const outfit of OUTFITS) for (const figure of [undefined, "boy"] as const) for (const pose of [undefined, "move"] as const) for (const { id: hair } of figure === "boy" ? BOY_HAIR_STYLES : HAIR_STYLES) {
      const layers = paintedHeroLayers({ skin, hair, hairColor: "#1B1210", outfit: outfit.id, outfitColor: "#6950B5", accessory: "none", build, figure }, pose);
      for (const l of layers) expect(existsSync(pub(l)), l).toBe(true);
    }
  });

  it("le garçon peint a ses figures dans les deux poses, avec le décalage de ses accessoires", () => {
    for (const pose of [undefined, "move"] as const) for (const skin of [...SKIN_TONES, "#7A4A30"]) for (const outfit of OUTFITS) for (const acc of ACCESSORIES) {
      const a = { skin, hair: "coils" as const, hairColor: "#1B1210", outfit: outfit.id, outfitColor: "#6950B5", accessory: acc.id, figure: "boy" as const };
      const specs = paintedHeroLayerSpecs(a, pose);
      expect(specs[0].src).toContain(pose === "move" ? "/boy/move/" : "/boy/stand/");
      for (const l of specs) expect(existsSync(pub(l.src)), l.src).toBe(true);
      if (specs.length > 1) expect(BOY_ACCESSORY_OFFSETS[specs[0].src.replace(/^\/art\/heroes\/boy\/|\.webp$/g, "")], specs[0].src).toBeDefined();
    }
  });

  it("les décors, couvertures, compagnons et objets peints existent", () => {
    const files = [
      ...Object.values(PAINTED_SCENES).map((s) => s.src),
      ...Object.values(STORY_PAINTED_SCENES).flatMap((m) => Object.values(m)).map((s) => s.src),
      ...Object.values(PAINTED_COVERS),
      ...Object.values(PAINTED_COMPANIONS).flatMap((c) => [c.rest, c.action]),
      ...Object.values(PAINTED_OBJECTS),
    ];
    expect(files.length).toBeGreaterThan(30);
    for (const f of files) expect(existsSync(pub(f)), f).toBe(true);
  });
});
