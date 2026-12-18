/**
 * Tests d'intégration contre une vraie base PostgreSQL.
 * Activés seulement si TEST_DATABASE_URL est défini (la base est entièrement réinitialisée !).
 *   TEST_DATABASE_URL=postgres://revora:revora@localhost:5432/revora_test npm test
 */
import { execSync } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

const url = process.env.TEST_DATABASE_URL;
const d = url ? describe : describe.skip;

type Mods = {
  db: typeof import("@/lib/server/db");
  books: typeof import("@/lib/server/books");
  credits: typeof import("@/lib/server/credits");
  stripe: typeof import("@/lib/server/stripe");
  auth: typeof import("@/lib/server/auth");
  illus: typeof import("@/lib/server/illustrations");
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
      illus: await import("@/lib/server/illustrations"),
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
  describe("illustrations IA", () => {
    const PNG = Buffer.from("fake-png").toString("base64");
    const prompts: string[] = [];
    /** Simule l'API Images : `fail(n)` dit si le n-ième appel échoue. */
    const mockImages = (fail: (n: number) => boolean) => {
      let n = 0;
      vi.stubGlobal("fetch", vi.fn(async (_url: string, init: { body: string }) => {
        prompts.push(JSON.parse(init.body).prompt);
        return fail(n++) ? new Response("err", { status: 500 }) : Response.json({ data: [{ b64_json: PNG }] });
      }));
    };
    const pages = async (id: string) => (await m.books.getOwnedBook(user.id, id)).content.pages;
    const newBook = async () => (await m.books.createBook(user, input())).id;

    beforeAll(async () => {
      process.env.OPENAI_API_KEY = "test-key";
      process.env.AI_IMAGES_ENABLED = "true";
      await m.credits.grantCredits(user.id, 40, "test", "grant-illus");
    });
    afterAll(() => { vi.unstubAllGlobals(); delete process.env.OPENAI_API_KEY; delete process.env.AI_IMAGES_ENABLED; });

    it("réservé à la formule Famille, et seulement si le service est configuré", async () => {
      const id = await newBook();
      await expect(m.illus.startIllustrationJob(user, id)).rejects.toMatchObject({ status: 403 });
      await m.db.query("UPDATE subscriptions SET plan_code = 'famille' WHERE user_id = $1", [user.id]);
      delete process.env.AI_IMAGES_ENABLED;
      await expect(m.illus.startIllustrationJob(user, id)).rejects.toMatchObject({ status: 503 });
      process.env.AI_IMAGES_ENABLED = "true";
    });

    it("génère toutes les pages, débite 2 crédits et n'envoie jamais le prénom", async () => {
      mockImages(() => false);
      const id = await newBook();
      const before = await m.credits.creditBalance(user.id);
      const job = await m.illus.startIllustrationJob(user, id);
      expect(await m.credits.creditBalance(user.id)).toBe(before - 2);
      await expect(m.illus.startIllustrationJob(user, id)).rejects.toMatchObject({ status: 409 }); // déjà en cours
      await m.illus.runIllustrationJob(job.id);
      const done = await m.illus.latestJob(id);
      expect(done).toMatchObject({ status: "done", done: job.total, failed: 0, refunded: false });
      expect((await pages(id)).every((p) => p.imageUrl?.startsWith(`/api/files/books/${id}/`))).toBe(true);
      expect(prompts.length).toBe(job.total);
      for (const p of prompts) expect(p).not.toMatch(/tidou/i);
      await expect(m.illus.startIllustrationJob(user, id)).rejects.toMatchObject({ status: 409 }); // rien à faire
    });

    it("rembourse les crédits si aucune illustration n'a pu être créée", async () => {
      mockImages(() => true);
      const id = await newBook();
      const before = await m.credits.creditBalance(user.id);
      const job = await m.illus.startIllustrationJob(user, id);
      await m.illus.runIllustrationJob(job.id);
      expect(await m.illus.latestJob(id)).toMatchObject({ status: "failed", done: 0, refunded: true });
      expect(await m.credits.creditBalance(user.id)).toBe(before);
      expect((await pages(id)).some((p) => p.imageUrl)).toBe(false);
      // Après un remboursement, une nouvelle tentative est de nouveau payante.
      expect((await m.illus.illustrationOffer(user, id)).cost).toBe(2);
    });

    it("échec partiel : pas de remboursement, et la reprise des pages manquantes est gratuite", async () => {
      mockImages((n) => n === 0);
      const id = await newBook();
      const first = await m.illus.startIllustrationJob(user, id);
      await m.illus.runIllustrationJob(first.id);
      expect(await m.illus.latestJob(id)).toMatchObject({ status: "partial", failed: 1, refunded: false });
      const before = await m.credits.creditBalance(user.id);
      mockImages(() => false);
      const retry = await m.illus.startIllustrationJob(user, id);
      expect(retry).toMatchObject({ credits: 0, total: 1 });
      await m.illus.runIllustrationJob(retry.id);
      expect(await m.credits.creditBalance(user.id)).toBe(before);
      expect((await pages(id)).every((p) => p.imageUrl)).toBe(true);
    });

    it("une génération interrompue est clôturée et remboursée", async () => {
      const id = await newBook();
      const before = await m.credits.creditBalance(user.id);
      const job = await m.illus.startIllustrationJob(user, id);
      await m.db.query("UPDATE illustration_jobs SET status = 'running', updated_at = now() - interval '1 hour' WHERE id = $1", [job.id]);
      expect(await m.illus.latestJob(id)).toMatchObject({ status: "failed", refunded: true });
      expect(await m.credits.creditBalance(user.id)).toBe(before);
      expect(await m.credits.grantCredits(user.id, 2, "ai_illustrations_refund", job.id)).toBe(false); // jamais remboursé deux fois
    });

    it("un signalement masque l'illustration ; l'administration peut la rétablir", async () => {
      const id = (await m.db.one<{ book_id: string }>("SELECT book_id FROM illustration_jobs WHERE status = 'done' LIMIT 1"))!.book_id;
      const target = (await pages(id))[1];
      expect(await m.illus.hidePageImage(id, target.id)).toBe(true);
      let page = (await pages(id))[1];
      expect(page.imageUrl).toBeUndefined();
      expect(page.hiddenImageUrl).toBe(target.imageUrl);
      expect(m.illus.pagesToIllustrate((await m.books.getOwnedBook(user.id, id)).content)).toEqual([]); // pas régénérée
      expect(await m.illus.hidePageImage(id, target.id)).toBe(false);
      expect(await m.illus.restorePageImage(id, target.id)).toBe(true);
      page = (await pages(id))[1];
      expect(page.imageUrl).toBe(target.imageUrl);
      expect(page.hiddenImageUrl).toBeUndefined();
      expect((await pages(id)).length).toBeGreaterThan(5); // les autres pages sont intactes
    });
  });
});
