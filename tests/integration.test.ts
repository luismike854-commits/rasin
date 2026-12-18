/**
 * Tests d'intégration contre une vraie base PostgreSQL.
 * Activés seulement si TEST_DATABASE_URL est défini (la base est entièrement réinitialisée !).
 *   TEST_DATABASE_URL=postgres://revora:revora@localhost:5432/revora_test npm test
 */
import { execSync } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const url = process.env.TEST_DATABASE_URL;
const d = url ? describe : describe.skip;

type Mods = {
  db: typeof import("@/lib/server/db");
  books: typeof import("@/lib/server/books");
  credits: typeof import("@/lib/server/credits");
  stripe: typeof import("@/lib/server/stripe");
  auth: typeof import("@/lib/server/auth");
};
let m: Mods;
let user: import("@/lib/server/auth").User;
let heroId: string;

const selections = { missionId: "", powerId: "fly", objectId: "lantern", placeId: "jacmel" };

d("parcours principal (base réelle)", () => {
  beforeAll(async () => {
    const env = { ...process.env, DATABASE_URL: url!, SEED_DEMO: "false", ADMIN_EMAIL: "admin@test.local", ADMIN_PASSWORD: "admin-password-test" };
    execSync(`psql "${url}" -qc "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"`, { stdio: "ignore" });
    execSync("npx tsx scripts/migrate.ts && npx tsx scripts/seed.ts", { env, stdio: "ignore" });
    process.env.DATABASE_URL = url;
    m = {
      db: await import("@/lib/server/db"), books: await import("@/lib/server/books"), credits: await import("@/lib/server/credits"),
      stripe: await import("@/lib/server/stripe"), auth: await import("@/lib/server/auth"),
    };
    const u = await m.db.one<{ id: string }>(
      "INSERT INTO users(email, password_hash, display_name, guardian_confirmed_at) VALUES ('p@test.local', $1, 'P', now()) RETURNING id",
      [await m.auth.hashPassword("motdepasse")]
    );
    user = { id: u!.id, email: "p@test.local", display_name: "P", role: "parent", locale: "fr", has_pin: false, parent_unlocked: true, created_at: "" };
    const { buildReferenceSheet } = await import("@/lib/engine/hero");
    const hero = { name: "Tidou", age: 6, appearance: { skin: "#6B4128", hair: "afro", hairColor: "#1B1210", outfit: "explorer", outfitColor: "#4A9B98", accessory: "glasses" }, personality: "brave", talents: ["drums"], companion: "kap" } as const;
    const h = await m.db.one<{ id: string }>(
      "INSERT INTO heroes(user_id, name, age, appearance, personality, talents, companion, reference_sheet) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING id",
      [user.id, hero.name, hero.age, JSON.stringify(hero.appearance), hero.personality, [...hero.talents], hero.companion, JSON.stringify(buildReferenceSheet({ ...hero, talents: [...hero.talents] }))]
    );
    heroId = h!.id;
    const story = await (await import("@/lib/server/catalog")).getStory("le-tap-tap-des-etoiles");
    selections.missionId = story!.missions[0].id;
  }, 120_000);

  afterAll(async () => { if (m) await m.db.pool().end(); });

  const input = (over: Partial<{ length: "short" | "medium" | "long"; storySlug: string }> = {}) => ({
    heroId, storySlug: over.storySlug ?? "le-tap-tap-des-etoiles", locale: "ht" as const, length: over.length ?? "short", mode: "demo" as const, selections,
  });

  it("la première histoire est offerte", async () => {
    const r = await m.books.createBook(user, input());
    expect(r.cost).toBe(0);
    expect(r.mode).toBe("demo");
    const book = await m.books.getOwnedBook(user.id, r.id);
    expect(book.content.pages.length).toBeGreaterThan(5);
    expect(book.title).toBe("Taptap zetwal yo"); // livre demandé en kreyòl
    expect(book.locale).toBe("ht");
  });

  it("refuse un deuxième livre sans crédits (402)", async () => {
    await expect(m.books.createBook(user, input())).rejects.toMatchObject({ status: 402 });
  });

  it("débite les crédits, y compris deux livres de la même aventure", async () => {
    await m.credits.grantCredits(user.id, 5, "test", "grant-1");
    expect(await m.credits.grantCredits(user.id, 5, "test", "grant-1")).toBe(false); // idempotent
    await m.books.createBook(user, input({ length: "medium" }));
    await m.books.createBook(user, input({ length: "short" }));
    expect(await m.credits.creditBalance(user.id)).toBe(2);
    await expect(m.books.createBook(user, input({ length: "long" }))).rejects.toMatchObject({ status: 402 });
  });

  it("n'accède pas au livre d'une autre famille", async () => {
    const r = await m.db.one<{ id: string }>("SELECT id FROM books WHERE user_id = $1 LIMIT 1", [user.id]);
    await expect(m.books.getOwnedBook("00000000-0000-0000-0000-000000000000", r!.id)).rejects.toMatchObject({ status: 404 });
  });

  it("webhook Stripe : crédits mensuels une seule fois par facture", async () => {
    await m.db.query("INSERT INTO subscriptions(user_id, plan_code, status, stripe_subscription_id) VALUES ($1, 'reveur', 'active', 'sub_test')", [user.id]);
    const ev = { id: "evt_1", type: "invoice.paid", data: { object: { id: "in_1", parent: { subscription_details: { subscription: "sub_test" } } } } };
    const before = await m.credits.creditBalance(user.id);
    await m.stripe.handleStripeEvent(ev);
    await m.stripe.handleStripeEvent(ev);
    await m.stripe.handleStripeEvent({ ...ev, id: "evt_2" });
    expect(await m.credits.creditBalance(user.id)).toBe(before + 12);
    expect((await m.credits.currentPlan(user.id)).plan.code).toBe("reveur");
  });

  it("mode de paiement : les clés live restent bloquées sans STRIPE_LIVE_ENABLED", () => {
    const saved = process.env.STRIPE_SECRET_KEY;
    process.env.STRIPE_SECRET_KEY = "sk_live_x";
    delete process.env.STRIPE_LIVE_ENABLED;
    expect(m.stripe.stripeMode()).toBe("live_blocked");
    process.env.STRIPE_SECRET_KEY = "sk_test_x";
    expect(m.stripe.stripeMode()).toBe("test");
    process.env.STRIPE_SECRET_KEY = saved;
  });
});
