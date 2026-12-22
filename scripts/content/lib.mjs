/** Shared by the kit content export and the leak test. */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const KITS = ["jugnu", "jugaad", "yantra", "drishti"];
export const FINGERPRINTS = path.join(ROOT, "content/private-fingerprints.json");
/** A run of this many words is specific enough to recognise a sentence; shorter private strings are not checked. */
export const WINDOW = 6;

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

/** Lower-case words only, so HTML escapes, JSON escapes and punctuation cannot hide a match. */
export function words(text) {
  return text
    .replace(/\\+u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\\+[nrt]/g, " ")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (_, n) => ENTITIES[n])
    .replace(/['’\\]/g, "")
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

export const hash = (list) => createHash("sha256").update(list.join(" ")).digest("hex").slice(0, 20);

/** Every run of WINDOW words in a text, hashed. */
export function windows(text) {
  const w = words(text);
  const out = [];
  for (let i = 0; i + WINDOW <= w.length; i++) out.push(hash(w.slice(i, i + WINDOW)));
  return out;
}

/** Every string inside a value, line by line. */
export function strings(value) {
  if (typeof value === "string") return value.split("\n");
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

export function walk(dir, test, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, test, out);
    else if (test(e.name)) out.push(p);
  }
  return out;
}
