import { z } from "zod";
import { SCENE_KEYS } from "./types";

const ltext = z.object({ fr: z.string() }).catchall(z.string());
const scene = z.enum(SCENE_KEYS);
const lengths = z.array(z.enum(["short", "medium", "long"]));

export const storyNodeSchema = z.object({
  id: z.string().min(1),
  scene,
  text: ltext,
  lengths: lengths.optional(),
  next: z.string().optional(),
  choice: z
    .object({
      key: z.string().min(1),
      prompt: ltext,
      options: z.array(z.object({ id: z.string().min(1), label: ltext, next: z.string().min(1) })).min(2).max(4),
    })
    .optional(),
  ending: z.boolean().optional(),
  echoes: z.record(z.string(), ltext).optional(),
  isPlacePage: z.boolean().optional(),
  pose: z.enum(["move"]).optional(),
});

export const storySchema = z
  .object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    collection: z.string().min(1),
    sortOrder: z.number().int(),
    title: ltext,
    tagline: ltext,
    synopsis: ltext,
    fictionNote: ltext,
    ageBands: z.array(z.enum(["3-5", "6-8", "9-12"])).min(1),
    theme: z.object({ from: z.string(), via: z.string(), to: z.string(), accent: z.string(), ink: z.string() }),
    coverScene: scene,
    missions: z.array(z.object({ id: z.string(), label: ltext, goal: ltext })).min(1),
    culture: z.array(z.string()),
    start: z.string(),
    nodes: z.array(storyNodeSchema).min(2),
  })
  .superRefine((story, ctx) => {
    const ids = new Set(story.nodes.map((n) => n.id));
    if (ids.size !== story.nodes.length) ctx.addIssue({ code: "custom", message: "Identifiants de pages en double" });
    if (!ids.has(story.start)) ctx.addIssue({ code: "custom", message: `Page de départ inconnue : ${story.start}` });
    for (const n of story.nodes) {
      const targets = [n.next, ...(n.choice?.options.map((o) => o.next) ?? [])].filter(Boolean) as string[];
      for (const t of targets) if (!ids.has(t)) ctx.addIssue({ code: "custom", message: `Lien vers une page inconnue : ${n.id} → ${t}` });
      if (!n.ending && !n.next && !n.choice) ctx.addIssue({ code: "custom", message: `La page ${n.id} n'a pas de suite` });
    }
    if (!story.nodes.some((n) => n.ending)) ctx.addIssue({ code: "custom", message: "Aucune fin définie" });
  });
