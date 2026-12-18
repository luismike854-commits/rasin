import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { HttpError } from "./auth";

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json(data, init);
}

export function fail(status: number, code: string, message: string) {
  return NextResponse.json({ error: code, message }, { status });
}

/** Enveloppe une route API : erreurs métier → JSON propre, sans fuite de détails internes. */
export function handler<A extends unknown[]>(fn: (...args: A) => Promise<Response>) {
  return async (...args: A): Promise<Response> => {
    try {
      return await fn(...args);
    } catch (e) {
      if (e instanceof HttpError) return fail(e.status, e.code, e.message);
      if (e instanceof ZodError) return fail(400, "invalid_input", e.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
      console.error(e);
      return fail(500, "server_error", "Une erreur inattendue est survenue.");
    }
  };
}

/** Limiteur de débit simple en mémoire (par instance) pour les routes sensibles. */
const buckets = new Map<string, { count: number; reset: number }>();
export function rateLimit(key: string, max: number, windowMs: number): void {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return;
  }
  b.count++;
  if (b.count > max) throw new HttpError(429, "rate_limited", "Trop de tentatives, réessayez dans quelques minutes.");
}

export function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
}
