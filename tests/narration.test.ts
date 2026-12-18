import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SEED_STORIES } from "@/lib/content/stories";
import { CULTURE_ENTRIES } from "@/lib/content/culture";
import { assembleBook } from "@/lib/engine/assemble";
import { narrationText } from "@/lib/engine/narration";
import { narrate, NarrationUnavailable } from "@/lib/ai/tts";
import { deletePrefix } from "@/lib/server/storage";
import type { HeroInput } from "@/lib/content/types";

const hero: HeroInput = {
  name: "Nadège", age: 7,
  appearance: { skin: "#8D5A3B", hair: "braids", hairColor: "#1B1210", outfit: "dress", outfitColor: "#4A9B98", accessory: "none" },
  personality: "kind", talents: ["singing"], companion: "lanbi",
};
const story = SEED_STORIES[0];
const book = assembleBook({
  story, hero, locale: "ht", length: "short", culture: CULTURE_ENTRIES,
  selections: { missionId: story.missions[0].id, powerId: "fly", objectId: "drum", placeId: "jacmel" },
});

describe("texte de narration", () => {
  it("lit la couverture, chaque page, « Derrière la magie » et la fin", () => {
    expect(narrationText(book, { kind: "cover" }, {}, "Fen")).toContain(book.title);
    for (const p of book.pages) expect(narrationText(book, { kind: "page", id: p.id }, {}, "Fen")).toContain(p.text.slice(0, 30));
    expect(narrationText(book, { kind: "magic" }, {}, "Fen")).toContain(book.behindMagic[0].title);
    expect(narrationText(book, { kind: "end" }, {}, "Fen")).toBe(`Fen. ${book.title}.`);
  });
  it("lit la question et les options d'un choix non fait, pas d'un choix déjà fait", () => {
    const choicePage = book.pages.find((p) => p.choice)!;
    const opt = choicePage.choice!.options[0];
    expect(narrationText(book, { kind: "page", id: choicePage.id }, {}, "Fen")).toContain(opt.label);
    expect(narrationText(book, { kind: "page", id: choicePage.id }, { [choicePage.choice!.key]: opt.id }, "Fen")).not.toContain(choicePage.choice!.prompt);
  });
  it("refuse une page qui n'existe pas", () => {
    expect(narrationText(book, { kind: "page", id: "inconnue" }, {}, "Fen")).toBeNull();
  });
});

describe("narration ElevenLabs", () => {
  const bookId = "00000000-0000-4000-8000-00000000a0d1";
  const env = { ...process.env };
  const fetchMock = vi.fn(async () => new Response(new Uint8Array([1, 2, 3]), { status: 200 }));

  beforeEach(() => {
    process.env.ELEVENLABS_API_KEY = "test-key";
    process.env.ELEVENLABS_VOICE_FR = "voix-fr";
    delete process.env.ELEVENLABS_VOICE_HT;
    delete process.env.ELEVENLABS_VOICE_DEFAULT;
    delete process.env.S3_BUCKET;
    fetchMock.mockClear();
    vi.stubGlobal("fetch", fetchMock);
  });
  afterEach(() => { vi.unstubAllGlobals(); process.env = { ...env }; });
  afterAll(() => deletePrefix(`books/${bookId}/`));

  it("ne synthétise qu'une fois le même passage (cache)", async () => {
    const first = await narrate(bookId, "Bonjour Nadège.", "fr");
    const second = await narrate(bookId, "Bonjour Nadège.", "fr");
    expect(first.cached).toBe(false);
    expect(second.cached).toBe(true);
    expect([...second.audio]).toEqual([1, 2, 3]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("signale l'absence de voix pour la langue du livre, sans appeler le service", async () => {
    await expect(narrate(bookId, "Bonjou.", "ht")).rejects.toBeInstanceOf(NarrationUnavailable);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("transforme une erreur du service en indisponibilité (repli côté lecteur)", async () => {
    fetchMock.mockImplementationOnce(async () => new Response("quota", { status: 401 }));
    await expect(narrate(bookId, "Autre texte.", "fr")).rejects.toBeInstanceOf(NarrationUnavailable);
  });
});
