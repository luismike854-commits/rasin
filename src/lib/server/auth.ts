import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { one, query } from "./db";

export const SESSION_COOKIE = "revora_session";
const SESSION_DAYS = 30;
const PARENT_UNLOCK_MINUTES = 15;

export type User = {
  id: string;
  email: string;
  display_name: string;
  role: "parent" | "admin";
  locale: string;
  has_pin: boolean;
  parent_unlocked: boolean;
  created_at: string;
};

export class HttpError extends Error {
  constructor(public status: number, public code: string, message?: string) {
    super(message ?? code);
  }
}

const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

export async function hashPassword(pw: string): Promise<string> {
  return bcrypt.hash(pw, 12);
}
export async function verifyPassword(pw: string, hash: string): Promise<boolean> {
  return bcrypt.compare(pw, hash);
}

export async function createSession(userId: string): Promise<string> {
  const token = randomBytes(32).toString("base64url");
  await query(
    `INSERT INTO sessions(user_id, token_hash, expires_at) VALUES ($1, $2, now() + interval '${SESSION_DAYS} days')`,
    [userId, sha256(token)]
  );
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
  return token;
}

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await query("DELETE FROM sessions WHERE token_hash = $1", [sha256(token)]);
  jar.delete(SESSION_COOKIE);
}

async function sessionToken(): Promise<string | undefined> {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}

export async function getCurrentUser(): Promise<User | null> {
  if (!process.env.DATABASE_URL) return null;
  const token = await sessionToken();
  if (!token) return null;
  return one<User>(
    `SELECT u.id, u.email, u.display_name, u.role, u.locale, u.created_at,
            (u.parent_pin_hash IS NOT NULL) AS has_pin,
            (s.parent_unlocked_until IS NOT NULL AND s.parent_unlocked_until > now()) AS parent_unlocked
       FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [sha256(token)]
  );
}

export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) throw new HttpError(401, "unauthenticated", "Connexion requise");
  return user;
}

export async function requireAdmin(): Promise<User> {
  const user = await requireUser();
  if (user.role !== "admin") throw new HttpError(403, "forbidden", "Accès réservé aux administrateurs");
  return user;
}

/** Les actions sensibles (achats, suppression, réglages) exigent un déverrouillage parental récent. */
export async function requireParentUnlocked(): Promise<User> {
  const user = await requireUser();
  if (!user.parent_unlocked) throw new HttpError(403, "parent_lock", "Validation parentale requise");
  return user;
}

export async function unlockParent(userId: string, secret: string): Promise<boolean> {
  const row = await one<{ password_hash: string; parent_pin_hash: string | null }>(
    "SELECT password_hash, parent_pin_hash FROM users WHERE id = $1",
    [userId]
  );
  if (!row) return false;
  const ok = row.parent_pin_hash ? await bcrypt.compare(secret, row.parent_pin_hash) : await bcrypt.compare(secret, row.password_hash);
  if (!ok) return false;
  const token = await sessionToken();
  await query(
    `UPDATE sessions SET parent_unlocked_until = now() + interval '${PARENT_UNLOCK_MINUTES} minutes' WHERE token_hash = $1`,
    [sha256(token ?? "")]
  );
  return true;
}

export async function lockParent(): Promise<void> {
  const token = await sessionToken();
  if (token) await query("UPDATE sessions SET parent_unlocked_until = NULL WHERE token_hash = $1", [sha256(token)]);
}
