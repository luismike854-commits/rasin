/*
 * Données de démarrage : collections, 6 aventures, base culturelle, formules, packs de crédits,
 * compte administrateur (ADMIN_EMAIL / ADMIN_PASSWORD) et, si SEED_DEMO=true, un compte parent de démonstration.
 * Idempotent : peut être relancé sans dupliquer les données. Ne remplace pas les réglages de prix
 * modifiés depuis l'administration (ON CONFLICT DO NOTHING pour les formules).
 */
import bcrypt from "bcryptjs";
import { Client } from "pg";
import { COLLECTIONS } from "../src/lib/content/collections";
import { CULTURE_ENTRIES } from "../src/lib/content/culture";
import { SEED_STORIES } from "../src/lib/content/stories";
import { SEED_CREDIT_PACKS, SEED_PLANS } from "../src/lib/content/plans";
import { storySchema } from "../src/lib/content/schema";
import { buildReferenceSheet } from "../src/lib/engine/hero";

async function main() {
  const client = new Client({ connectionString: process.env.DATABASE_URL, ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : undefined });
  await client.connect();

  for (const c of COLLECTIONS) {
    await client.query(
      "INSERT INTO collections(slug, sort_order, data) VALUES ($1,$2,$3) ON CONFLICT (slug) DO UPDATE SET sort_order = EXCLUDED.sort_order, data = EXCLUDED.data",
      [c.slug, c.sortOrder, JSON.stringify(c)]
    );
  }
  for (const s of SEED_STORIES) {
    storySchema.parse(s);
    await client.query(
      `INSERT INTO stories(slug, collection_slug, sort_order, content) VALUES ($1,$2,$3,$4)
       ON CONFLICT (slug) DO UPDATE SET content = EXCLUDED.content, collection_slug = EXCLUDED.collection_slug,
         sort_order = EXCLUDED.sort_order, version = stories.version + 1, updated_at = now()
       WHERE stories.content IS DISTINCT FROM EXCLUDED.content`,
      [s.slug, s.collection, s.sortOrder, JSON.stringify(s)]
    );
  }
  for (const e of CULTURE_ENTRIES) {
    // Si le texte change, l'entrée repasse « à vérifier ».
    await client.query(
      `INSERT INTO culture_entries(slug, data) VALUES ($1,$2)
       ON CONFLICT (slug) DO UPDATE SET data = EXCLUDED.data, review_status = 'to_verify', reviewed_by = NULL, reviewed_at = NULL, updated_at = now()
       WHERE culture_entries.data IS DISTINCT FROM EXCLUDED.data`,
      [e.slug, JSON.stringify(e)]
    );
  }
  for (const p of SEED_PLANS) {
    await client.query(
      `INSERT INTO plans(code, sort_order, price_cents, interval, monthly_credits, signup_credits, max_children, stripe_price_id, data)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT (code) DO NOTHING`,
      [p.code, p.sort_order, p.price_cents, p.interval, p.monthly_credits, p.signup_credits, p.max_children,
        p.code === "reveur" ? process.env.STRIPE_PRICE_REVEUR || null : p.code === "famille" ? process.env.STRIPE_PRICE_FAMILLE || null : null,
        JSON.stringify(p.data)]
    );
  }
  for (const k of SEED_CREDIT_PACKS) {
    await client.query("INSERT INTO credit_packs(code, credits, price_cents) VALUES ($1,$2,$3) ON CONFLICT (code) DO NOTHING", [k.code, k.credits, k.price_cents]);
  }

  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    if (adminPassword.length < 12) throw new Error("ADMIN_PASSWORD doit contenir au moins 12 caractères");
    await client.query(
      `INSERT INTO users(email, password_hash, display_name, role, guardian_confirmed_at) VALUES ($1,$2,'Administration RÈVORA','admin', now())
       ON CONFLICT (email) DO UPDATE SET role = 'admin'`,
      [adminEmail, await bcrypt.hash(adminPassword, 12)]
    );
    console.log(`Administrateur : ${adminEmail}`);
  } else {
    console.log("ADMIN_EMAIL / ADMIN_PASSWORD absents : aucun administrateur créé.");
  }

  if (process.env.SEED_DEMO === "true") {
    const email = "demo@revora.test";
    const { rows } = await client.query<{ id: string }>(
      `INSERT INTO users(email, password_hash, display_name, guardian_confirmed_at) VALUES ($1,$2,'Famille Démo', now())
       ON CONFLICT (email) DO UPDATE SET display_name = EXCLUDED.display_name RETURNING id`,
      [email, await bcrypt.hash("revora-demo-2026", 12)]
    );
    const userId = rows[0].id;
    const has = await client.query("SELECT 1 FROM child_profiles WHERE user_id = $1", [userId]);
    if (!has.rowCount) {
      const child = await client.query<{ id: string }>("INSERT INTO child_profiles(user_id, nickname, age_band) VALUES ($1,'Naïka','6-8') RETURNING id", [userId]);
      const hero = {
        name: "Naïka", age: 7, personality: "curious", talents: ["drawing", "singing"], companion: "zanzi",
        appearance: { skin: "#8D5A3B", hair: "puffs", hairColor: "#1B1210", outfit: "karabela", outfitColor: "#6950B5", accessory: "strawhat" },
      } as const;
      await client.query(
        `INSERT INTO heroes(user_id, child_id, name, age, appearance, personality, talents, companion, reference_sheet)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [userId, child.rows[0].id, hero.name, hero.age, JSON.stringify(hero.appearance), hero.personality, hero.talents, hero.companion,
          JSON.stringify(buildReferenceSheet({ ...hero, talents: [...hero.talents], appearance: { ...hero.appearance } }))]
      );
      await client.query("INSERT INTO credit_ledger(user_id, delta, reason, ref) VALUES ($1, 6, 'demo_grant', 'seed') ON CONFLICT DO NOTHING", [userId]);
    }
    console.log(`Compte de démonstration : ${email} / revora-demo-2026 (à ne pas activer en production)`);
  }

  await client.end();
  console.log("Données de démarrage chargées.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
