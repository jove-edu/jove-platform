/**
 * Kit HQ files (content/source/<kit>/kit.json, private, never committed) → public website content.
 *
 *   node scripts/content/export.mjs            writes content/public/<kit>.json, the pictures and the leak-test fingerprints
 *   node scripts/content/export.mjs --source <dir> --overrides <dir> --out <dir>   the same, for the tests
 *
 * It is an allow-list: only the fields named in projectRecord() and kitRecord() are ever written.
 * Anything new in kit.json stays private until it is added here on purpose.
 */
import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { FINGERPRINTS, KITS, ROOT, WINDOW, hash, strings, windows, words } from "./lib.mjs";

const arg = (name, fallback) => {
  const i = process.argv.indexOf(name);
  return i > 0 ? path.resolve(process.argv[i + 1]) : fallback;
};
const SOURCE = arg("--source", path.join(ROOT, "content/source"));
const OVERRIDES = arg("--overrides", path.join(ROOT, "content/overrides"));
const OUT = arg("--out", null);
const PUBLIC_DIR = OUT ?? path.join(ROOT, "content/public");
const IMAGE_DIR = OUT ? path.join(OUT, "images") : path.join(ROOT, "public/images/projects");
const FINGERPRINT_FILE = OUT ? path.join(OUT, "private-fingerprints.json") : FINGERPRINTS;

const text = z.string().trim().min(1);
const Project = z.looseObject({
  id: z.string().regex(/^[PC]\d{2}$/),
  type: z.enum(["guided", "challenge"]),
  title: text,
  problem: text,
  parts: z.array(text).min(1),
  image: z.string().regex(/^img\/[pc]\d{2}\.jpg$/),
  concept: text.optional(),
  level: z.enum(["Starter", "Core", "Stretch"]).optional(),
  periods: z.number().int().positive().optional(),
  curriculum: text.optional(),
  safety: text.optional(),
});
const Kit = z.looseObject({
  slug: text,
  name: text,
  accent: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  grades: text,
  ages: text,
  tagline: text,
  outcomes: z.array(text),
  specs: z.array(z.tuple([text, text])),
  faq: z.array(z.tuple([text, text])),
  components: z.array(z.looseObject({ part: text })),
  projects: z.array(Project).min(1),
});
const Overrides = z.strictObject({
  /** id of the one guided project published in full; null until a founder picks it */
  sample: z.string().nullable(),
  /** public tagline, in place of the one in kit.json */
  tagline: text.optional(),
  /** reason the pictures are not published, or null */
  holdImages: z.string().nullable(),
  /** project id → why its picture is not used yet; the drawn picture is shown instead */
  holdPictures: z.record(z.string(), z.string()).default({}),
  /** picture kind per project id; everything else is an AI render */
  imageKind: z.record(z.string(), z.enum(["ai-render", "product-photo", "lifestyle"])),
  warnings: z.array(text),
  /** public text replaced or (null) left out, by label or question */
  specs: z.record(z.string(), text.nullable()),
  faq: z.record(z.string(), text.nullable()),
  hideComponents: z.array(text),
});

/** Words that must not reach the public site: unverified claims, internal notes, prices (they come from HQ). */
const BANNED = [/\bvideos\b|\bvideo (for|library|and quiz)\b|\bhas a video\b/i, /\[(check|likely|guess)/i, /₹/, /\b(approved|award|certified)\b/i, /\bBIS\b/, /\bNEP\b/];

const slugify = (s) => s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const clip = (s, max) => (s.length <= max ? s : `${s.slice(0, s.lastIndexOf(" ", max - 1)).replace(/[,.;:]$/, "")}…`);

function projectRecord(p, kit, over, picture) {
  const slug = slugify(p.title);
  const sample = over.sample === p.id;
  return {
    kit: kit.slug,
    id: p.id,
    slug,
    path: `/projects/${kit.slug}/${slug}`,
    type: p.type,
    title: p.title,
    problem: p.problem,
    concept: p.concept ?? null,
    parts: p.parts,
    level: p.level ?? null,
    periods: p.periods ?? null,
    curriculum: p.curriculum ?? null,
    safety: p.safety ?? null,
    image: picture ? { src: picture, kind: over.imageKind[p.id] ?? "ai-render", alt: `${p.title}, finished build` } : null,
    seo: { title: `${p.title}: ${kit.grades} project`, meta: clip(`${p.problem} Build it with the JOVE ${kit.name} kit for ${kit.grades}.`, 158) },
    sample,
    ...(sample ? { full: { steps: p.steps, logic: p.logic, test: p.test, extend: p.extend, quiz: p.quiz } } : {}),
  };
}

function patched(pairs, changes, label) {
  for (const k of Object.keys(changes)) if (!pairs.some(([q]) => q === k)) throw new Error(`${label}: the override "${k}" matches nothing in kit.json`);
  return pairs.map(([q, a]) => [q, q in changes ? changes[q] : a]).filter(([, a]) => a !== null);
}

function kitRecord(kit, over, projects) {
  return {
    slug: kit.slug,
    name: kit.name,
    accent: kit.accent,
    grades: kit.grades,
    ages: kit.ages,
    tagline: over.tagline ?? kit.tagline,
    outcomes: kit.outcomes,
    warnings: over.warnings,
    specs: patched(kit.specs, over.specs, `${kit.slug} specs`),
    faq: patched(kit.faq, over.faq, `${kit.slug} faq`),
    components: kit.components.map((c) => c.part).filter((c) => !over.hideComponents.includes(c)),
    projects,
  };
}

async function pictures(kit, p, dir) {
  const file = path.join(dir, p.image);
  if (!fs.existsSync(file)) return null;
  const { default: sharp } = await import("sharp");
  const out = path.join(IMAGE_DIR, kit.slug);
  fs.mkdirSync(out, { recursive: true });
  const base = p.id.toLowerCase();
  // finished pictures are kept while they are newer than the source: making them all takes minutes
  const made = [`${base}.jpg`, ...[480, 768, 960].flatMap((w) => [`${base}-${w}.avif`, `${base}-${w}.webp`])].map((f) => path.join(out, f));
  const since = fs.statSync(file).mtimeMs;
  if (made.every((f) => fs.existsSync(f) && fs.statSync(f).size > 0 && fs.statSync(f).mtimeMs > since)) return `/images/projects/${kit.slug}/${base}`;
  // sharp drops EXIF unless asked to keep it
  for (const width of [480, 768, 960]) {
    const img = sharp(file).resize({ width, withoutEnlargement: true });
    await img.clone().avif({ quality: 50 }).toFile(path.join(out, `${base}-${width}.avif`));
    await img.clone().webp({ quality: 74 }).toFile(path.join(out, `${base}-${width}.webp`));
  }
  await sharp(file).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(out, `${base}.jpg`));
  return `/images/projects/${kit.slug}/${base}`;
}

const fail = (msg) => {
  console.error(`✗ ${msg}`);
  process.exit(1);
};

const records = [];
const sources = [];
for (const slug of KITS) {
  const dir = path.join(SOURCE, slug);
  const file = path.join(dir, "kit.json");
  if (!fs.existsSync(file)) fail(`${path.relative(ROOT, file)} is missing. The kit files are private: copy them in from the kit HQ first.`);
  const parsed = Kit.safeParse(JSON.parse(fs.readFileSync(file, "utf8")));
  if (!parsed.success) fail(`${slug}/kit.json: ${z.prettifyError(parsed.error)}`);
  const kit = { ...parsed.data, slug };
  const over = Overrides.parse(JSON.parse(fs.readFileSync(path.join(OVERRIDES, `${slug}.json`), "utf8")));
  if (over.sample && !kit.projects.some((p) => p.id === over.sample && p.type === "guided")) fail(`${slug}: the sample ${over.sample} is not a guided project`);

  const projects = [];
  for (const p of kit.projects) projects.push(projectRecord(p, kit, over, over.holdImages || over.holdPictures[p.id] ? null : await pictures(kit, p, dir)));
  // a picture put on hold must not stay reachable on the site
  const shown = new Set(projects.filter((p) => p.image).map((p) => p.id.toLowerCase()));
  const outDir = path.join(IMAGE_DIR, slug);
  if (fs.existsSync(outDir)) for (const f of fs.readdirSync(outDir)) if (/^[pc]\d{2}(-\d+)?\.(avif|webp|jpg)$/.test(f) && !shown.has(f.slice(0, 3))) fs.rmSync(path.join(outDir, f));
  const record = kitRecord(kit, over, projects);

  for (const key of ["id", "slug"]) {
    const seen = new Set();
    for (const p of projects) {
      if (seen.has(p[key])) fail(`${slug}: two projects share the ${key} "${p[key]}"`);
      seen.add(p[key]);
    }
  }
  for (const s of strings(record)) for (const re of BANNED) if (re.test(s)) fail(`${slug}: public text breaks ${re}: "${s}"`);
  records.push(record);
  sources.push(kit);
}

// Fingerprints: the first WINDOW words of every private line. One-way hashes, so they are fine in a public repository.
const open = new Set(records.flatMap((r) => strings(r)).flatMap(windows));
const secret = new Set();
for (const kit of sources) {
  for (const s of strings(kit)) {
    const w = words(s);
    if (w.length < WINDOW) continue;
    const h = hash(w.slice(0, WINDOW));
    if (!open.has(h)) secret.add(h);
  }
}

fs.mkdirSync(PUBLIC_DIR, { recursive: true });
for (const r of records) fs.writeFileSync(path.join(PUBLIC_DIR, `${r.slug}.json`), `${JSON.stringify(r, null, 1)}\n`);
fs.writeFileSync(FINGERPRINT_FILE, `${JSON.stringify([...secret].sort(), null, 0)}\n`);

const all = records.flatMap((r) => r.projects);
console.log(`✓ ${all.length} public projects: ${records.map((r) => `${r.name} ${r.projects.length}`).join(", ")}`);
console.log(`✓ ${all.filter((p) => p.image).length} pictures, ${secret.size} private fingerprints`);
