import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

/**
 * Stockage compatible S3 (AWS S3, Cloudflare R2, MinIO, Scaleway…).
 * Sans configuration S3 : disque local `./storage` (développement uniquement — non persistant sur Render).
 */
function s3(): S3Client | null {
  const { S3_BUCKET, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY, S3_REGION, S3_ENDPOINT } = process.env;
  if (!S3_BUCKET || !S3_ACCESS_KEY_ID || !S3_SECRET_ACCESS_KEY) return null;
  return new S3Client({
    region: S3_REGION || "auto",
    endpoint: S3_ENDPOINT || undefined,
    forcePathStyle: Boolean(S3_ENDPOINT),
    credentials: { accessKeyId: S3_ACCESS_KEY_ID, secretAccessKey: S3_SECRET_ACCESS_KEY },
  });
}

const LOCAL_DIR = path.join(process.cwd(), "storage");

function safeKey(key: string): string {
  if (!/^[a-zA-Z0-9/_.-]+$/.test(key) || key.includes("..")) throw new Error("Clé de stockage invalide");
  return key;
}

export async function putObject(key: string, body: Buffer, contentType: string): Promise<void> {
  key = safeKey(key);
  const client = s3();
  if (client) {
    await client.send(new PutObjectCommand({ Bucket: process.env.S3_BUCKET, Key: key, Body: body, ContentType: contentType }));
    return;
  }
  const file = path.join(LOCAL_DIR, key);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, body);
}

export async function getObject(key: string): Promise<Buffer | null> {
  key = safeKey(key);
  const client = s3();
  try {
    if (client) {
      const res = await client.send(new GetObjectCommand({ Bucket: process.env.S3_BUCKET, Key: key }));
      const bytes = await res.Body?.transformToByteArray();
      return bytes ? Buffer.from(bytes) : null;
    }
    return await readFile(path.join(LOCAL_DIR, key));
  } catch {
    return null;
  }
}

export async function deletePrefix(prefix: string): Promise<void> {
  prefix = safeKey(prefix);
  const client = s3();
  if (client) {
    const { ListObjectsV2Command, DeleteObjectsCommand } = await import("@aws-sdk/client-s3");
    const list = await client.send(new ListObjectsV2Command({ Bucket: process.env.S3_BUCKET, Prefix: prefix }));
    const objects = (list.Contents ?? []).map((o) => ({ Key: o.Key! }));
    if (objects.length) await client.send(new DeleteObjectsCommand({ Bucket: process.env.S3_BUCKET, Delete: { Objects: objects } }));
    return;
  }
  const { rm } = await import("node:fs/promises");
  await rm(path.join(LOCAL_DIR, prefix), { recursive: true, force: true });
}
