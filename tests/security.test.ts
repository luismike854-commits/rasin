import { describe, expect, it } from "vitest";
import { localModeration } from "@/lib/ai/moderation";
import { hashPassword, verifyPassword } from "@/lib/server/auth";
import { integrationStatus } from "@/lib/ai/status";

describe("modération locale", () => {
  it("laisse passer les textes des histoires", () => {
    expect(localModeration("Wiljens monte dans le tap-tap des étoiles avec Zanzi.").flagged).toBe(false);
    expect(localModeration("Bèt yo te kontan anpil nan lakou a.").flagged).toBe(false);
  });
  it("bloque les contenus inadaptés", () => {
    expect(localModeration("un pistolet").flagged).toBe(true);
  });
});

describe("mots de passe", () => {
  it("sont hachés et vérifiés", async () => {
    const h = await hashPassword("secret-123456");
    expect(h).not.toContain("secret");
    expect(await verifyPassword("secret-123456", h)).toBe(true);
    expect(await verifyPassword("autre", h)).toBe(false);
  });
});

describe("état des intégrations", () => {
  it("ne divulgue jamais de clé", () => {
    process.env.ANTHROPIC_API_KEY = "sk-ant-SECRET";
    const json = JSON.stringify(integrationStatus());
    expect(json).not.toContain("SECRET");
    expect(integrationStatus().find((s) => s.key === "story")?.configured).toBe(true);
    delete process.env.ANTHROPIC_API_KEY;
  });
});
