import { tr, type Locale } from "@/lib/i18n/locales";
import { COMPANIONS, MAGIC_OBJECTS, PERSONALITIES, PLACES, POWERS, TALENTS } from "@/lib/content/options";
import type {
  BehindMagicItem, BookContent, BookLength, BookSelections, CultureEntry, HeroInput, ResolvedPage, StoryDefinition, StoryNode,
} from "@/lib/content/types";

export class AssemblyError extends Error {}

type Vars = Record<string, string>;

export function fill(template: string, vars: Vars): string {
  return template.replace(/\{(\w+)\}/g, (m, key: string) => (key in vars ? vars[key] : m));
}

/** Variables de personnalisation disponibles dans les textes. */
export function buildVars(story: StoryDefinition, hero: HeroInput, sel: BookSelections, locale: Locale): Vars {
  const companion = COMPANIONS.find((c) => c.id === hero.companion);
  const mission = story.missions.find((m) => m.id === sel.missionId);
  const power = POWERS.find((p) => p.id === sel.powerId);
  const object = MAGIC_OBJECTS.find((o) => o.id === sel.objectId);
  const place = PLACES.find((p) => p.id === sel.placeId);
  const trait = PERSONALITIES.find((p) => p.id === hero.personality);
  const talent = TALENTS.find((t) => t.id === hero.talents[0]);
  if (!companion || !mission || !power || !object || !place || !trait || !talent) {
    throw new AssemblyError("Sélection incomplète ou invalide");
  }
  return {
    hero: hero.name,
    companion: companion.name,
    companionKind: tr(companion.kind, locale),
    mission: tr(mission.goal, locale),
    power: tr(power.phrase, locale),
    object: tr(object.phrase, locale),
    place: tr(place.name, locale),
    trait: tr(trait.phrase, locale),
    talent: tr(talent.phrase, locale),
  };
}

function includedFor(node: StoryNode, length: BookLength): boolean {
  return !node.lengths || node.lengths.includes(length);
}

/**
 * Suit les liens `next` en sautant les pages exclues pour la longueur choisie.
 * Les pages à choix et les fins sont toujours conservées.
 */
function skipTo(id: string | undefined, byId: Map<string, StoryNode>, length: BookLength): string | undefined {
  let cur = id;
  const seen = new Set<string>();
  while (cur) {
    if (seen.has(cur)) throw new AssemblyError(`Boucle détectée sur la page ${cur}`);
    seen.add(cur);
    const node = byId.get(cur);
    if (!node) throw new AssemblyError(`Page inconnue : ${cur}`);
    if (includedFor(node, length) || node.choice || node.ending) return cur;
    cur = node.next;
  }
  return undefined;
}

/**
 * Moteur de démonstration (sans IA) : assemble un livre à partir d'une aventure rédigée,
 * du héros et des choix de l'atelier. Déterministe et testable.
 */
export function assembleBook(params: {
  story: StoryDefinition;
  hero: HeroInput;
  selections: BookSelections;
  locale: Locale;
  length: BookLength;
  culture: (CultureEntry & { reviewStatus?: string })[];
}): BookContent {
  const { story, hero, selections, locale, length } = params;
  const vars = buildVars(story, hero, selections, locale);
  const byId = new Map(story.nodes.map((n) => [n.id, n]));
  const place = PLACES.find((p) => p.id === selections.placeId)!;

  const pages: ResolvedPage[] = [];
  for (const node of story.nodes) {
    if (!includedFor(node, length) && !node.choice && !node.ending) continue;
    const base: ResolvedPage = {
      id: node.id,
      scene: node.isPlacePage ? place.scene : node.scene,
      text: fill(tr(node.isPlacePage ? place.text : node.text, locale), vars),
    };
    if (node.pose && !node.isPlacePage) base.pose = node.pose;
    if (node.next) base.next = skipTo(node.next, byId, length);
    if (node.choice) {
      base.choice = {
        key: node.choice.key,
        prompt: fill(tr(node.choice.prompt, locale), vars),
        options: node.choice.options.map((o) => ({ id: o.id, label: fill(tr(o.label, locale), vars), next: skipTo(o.next, byId, length)! })),
      };
    }
    if (node.ending) base.ending = true;
    if (node.echoes) {
      base.echoes = Object.fromEntries(Object.entries(node.echoes).map(([k, v]) => [k, fill(tr(v, locale), vars)]));
    }
    pages.push(base);
  }

  const start = skipTo(story.start, byId, length);
  if (!start) throw new AssemblyError("Aucune page de départ");

  const cultureSlugs = [...story.culture, place.culture];
  const behindMagic: BehindMagicItem[] = [];
  for (const slug of [...new Set(cultureSlugs)]) {
    const entry = params.culture.find((c) => c.slug === slug);
    if (!entry) continue;
    behindMagic.push({
      slug,
      title: tr(entry.title, locale),
      body: tr(entry.body, locale),
      sources: entry.sources,
      reviewStatus: entry.reviewStatus ?? "to_verify",
    });
  }

  return {
    version: 1,
    title: tr(story.title, locale),
    subtitle: fill(
      tr({ fr: "Une aventure de {hero}", en: "An adventure of {hero}", ht: "Yon avanti {hero}" }, locale),
      vars
    ),
    start,
    pages,
    behindMagic,
    fictionNote: tr(story.fictionNote, locale),
    theme: story.theme,
    coverScene: story.coverScene,
  };
}

export type Decisions = Record<string, string>;

/**
 * Calcule le chemin de lecture à partir des décisions prises.
 * S'arrête sur la première page à choix sans décision, ou sur une fin.
 */
export function computePath(content: BookContent, decisions: Decisions): string[] {
  const byId = new Map(content.pages.map((p) => [p.id, p]));
  const path: string[] = [];
  let cur: string | undefined = content.start;
  while (cur && !path.includes(cur)) {
    const page = byId.get(cur);
    if (!page) break;
    path.push(cur);
    if (page.ending) break;
    if (page.choice) {
      const pick = decisions[page.choice.key];
      const opt = page.choice.options.find((o) => o.id === pick);
      if (!opt) break;
      cur = opt.next;
    } else cur = page.next;
  }
  return path;
}

/** Texte final d'une page, avec les échos des décisions antérieures. */
export function pageText(page: ResolvedPage, decisions: Decisions): string {
  if (!page.echoes) return page.text;
  const extra = Object.entries(page.echoes)
    .filter(([k]) => {
      const [key, opt] = k.split(":");
      return decisions[key] === opt;
    })
    .map(([, v]) => v);
  return [page.text, ...extra].join(" ");
}
