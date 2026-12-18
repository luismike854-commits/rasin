import type { BookContent } from "@/lib/content/types";
import { pageText, type Decisions } from "./assemble";

/** Partie du livre à lire à voix haute. */
export type NarrationPart = { kind: "cover" } | { kind: "page"; id: string } | { kind: "magic" } | { kind: "end" };

/**
 * Texte lu pour une partie du livre. Partagé par le lecteur (voix du navigateur)
 * et par le serveur (narration ElevenLabs) : le serveur ne lit ainsi que le contenu du livre.
 * `theEnd` est le mot « Fin » dans la langue du livre.
 */
export function narrationText(content: BookContent, part: NarrationPart, decisions: Decisions, theEnd: string): string | null {
  switch (part.kind) {
    case "cover":
      return [content.title, content.subtitle].filter(Boolean).join(". ");
    case "page": {
      const page = content.pages.find((p) => p.id === part.id);
      if (!page) return null;
      const awaiting = page.choice && !decisions[page.choice.key];
      const choice = awaiting ? ` ${page.choice!.prompt} ${page.choice!.options.map((o) => o.label).join(", ")}.` : "";
      return `${pageText(page, decisions)}${choice}`;
    }
    case "magic":
      return content.behindMagic.map((b) => `${b.title}. ${b.body}`).join(" ");
    case "end":
      return `${theEnd}. ${content.title}.`;
  }
}
