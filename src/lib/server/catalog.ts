import { one, query } from "./db";
import type { Collection, CultureEntry, StoryDefinition } from "@/lib/content/types";

export type StoryRow = StoryDefinition & { published: boolean; version: number };
export type CultureRow = CultureEntry & { reviewStatus: "to_verify" | "validated" | "rejected"; reviewedAt: string | null };

export async function listCollections(): Promise<Collection[]> {
  const rows = await query<{ data: Collection }>("SELECT data FROM collections ORDER BY sort_order");
  return rows.map((r) => r.data);
}

export async function listStories(opts: { includeUnpublished?: boolean } = {}): Promise<StoryRow[]> {
  const rows = await query<{ content: StoryDefinition; published: boolean; version: number }>(
    `SELECT content, published, version FROM stories ${opts.includeUnpublished ? "" : "WHERE published"} ORDER BY sort_order, slug`
  );
  return rows.map((r) => ({ ...r.content, published: r.published, version: r.version }));
}

export async function getStory(slug: string, opts: { includeUnpublished?: boolean } = {}): Promise<StoryRow | null> {
  const r = await one<{ content: StoryDefinition; published: boolean; version: number }>(
    "SELECT content, published, version FROM stories WHERE slug = $1",
    [slug]
  );
  if (!r || (!r.published && !opts.includeUnpublished)) return null;
  return { ...r.content, published: r.published, version: r.version };
}

export async function listCulture(): Promise<CultureRow[]> {
  const rows = await query<{ data: CultureEntry; review_status: CultureRow["reviewStatus"]; reviewed_at: string | null }>(
    "SELECT data, review_status, reviewed_at FROM culture_entries ORDER BY slug"
  );
  return rows.map((r) => ({ ...r.data, reviewStatus: r.review_status, reviewedAt: r.reviewed_at }));
}

export async function upsertStory(story: StoryDefinition, published = true): Promise<void> {
  await query(
    `INSERT INTO stories(slug, collection_slug, sort_order, published, content)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (slug) DO UPDATE SET collection_slug = EXCLUDED.collection_slug, sort_order = EXCLUDED.sort_order,
       content = EXCLUDED.content, version = stories.version + 1, updated_at = now()`,
    [story.slug, story.collection, story.sortOrder, published, JSON.stringify(story)]
  );
}
