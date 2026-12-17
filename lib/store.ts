import { promises as fs } from "fs";
import path from "path";

/** Tiny JSON-file store for newsletter + contact submissions (server-side).
 * On Vercel the project dir is read-only, so fall back to /tmp there —
 * submissions won't error, but they are ephemeral until a real
 * database/email provider replaces this store. */
const dataDir = () =>
  process.env.VERCEL ? path.join("/tmp", "quartz-choice-data") : path.join(process.cwd(), "data");
export async function appendRecord(file: string, record: Record<string, string>) {
  const dir = dataDir();
  await fs.mkdir(dir, { recursive: true });
  const fp = path.join(dir, file);
  let list: Record<string, string>[] = [];
  try { list = JSON.parse(await fs.readFile(fp, "utf8")); } catch { /* first write */ }
  list.push({ ...record, at: new Date().toISOString() });
  await fs.writeFile(fp, JSON.stringify(list, null, 2));
  return list;
}
export async function readRecords(file: string): Promise<Record<string, string>[]> {
  try {
    return JSON.parse(await fs.readFile(path.join(dataDir(), file), "utf8"));
  } catch { return []; }
}
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
