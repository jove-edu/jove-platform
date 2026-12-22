/**
 * Fails if any private kit text is in something the public can download.
 *
 *   node scripts/content/leak-test.mjs                 content/public, public/ and the finished build (.next)
 *   node scripts/content/leak-test.mjs <dir> [--fingerprints <file>]   any other folder (used by the tests)
 *
 * It needs only content/private-fingerprints.json, so it also runs on Vercel, where the kit files are not available.
 */
import fs from "node:fs";
import path from "node:path";
import { FINGERPRINTS, KITS, ROOT, WINDOW, hash, walk, words } from "./lib.mjs";

const args = process.argv.slice(2);
const at = args.indexOf("--fingerprints");
const secret = new Set(JSON.parse(fs.readFileSync(at >= 0 ? args[at + 1] : FINGERPRINTS, "utf8")));
if (!secret.size) throw new Error("There are no fingerprints to check against.");

const custom = args[0] && !args[0].startsWith("--") ? path.resolve(args[0]) : null;
const dirs = custom ? [custom] : ["content/public", "public", ".next/static", ".next/server/app"].map((d) => path.join(ROOT, d));
const isText = (n) => /\.(html|rsc|json|js|txt|xml|css|body|meta|svg)$/.test(n) && n !== "private-fingerprints.json";
const files = dirs.flatMap((d) => walk(d, isText));
if (!files.length) throw new Error("There is nothing to check.");

const problems = [];
for (const d of dirs) for (const f of walk(d, (n) => n === "kit.json")) problems.push(`${path.relative(ROOT, f)}: a private kit file`);

/** Field names allowed in the public records; "full" exists only on the free sample project. */
const KIT_KEYS = "slug name accent grades ages tagline outcomes warnings specs faq components projects".split(" ");
const PROJECT_KEYS = "kit id slug path type title problem concept parts level periods curriculum safety image seo sample".split(" ");
for (const slug of KITS) {
  const file = path.join(custom ?? path.join(ROOT, "content/public"), `${slug}.json`);
  if (!fs.existsSync(file)) {
    if (!custom) problems.push(`${slug}.json is missing from content/public`);
    continue;
  }
  const kit = JSON.parse(fs.readFileSync(file, "utf8"));
  for (const k of Object.keys(kit)) if (!KIT_KEYS.includes(k)) problems.push(`${slug}.json: private field "${k}"`);
  for (const p of kit.projects) for (const k of Object.keys(p)) if (!PROJECT_KEYS.includes(k) && !(k === "full" && p.sample === true)) problems.push(`${slug}.json ${p.id}: private field "${k}"`);
  if (kit.projects.filter((p) => p.sample).length > 1) problems.push(`${slug}.json: more than one free sample`);
}

const known = new Map(); // the same six words appear in many files, so remember the answer
for (const f of files) {
  const w = words(fs.readFileSync(f, "utf8"));
  for (let i = 0; i + WINDOW <= w.length; i++) {
    const run = w.slice(i, i + WINDOW);
    const key = run.join(" ");
    let hit = known.get(key);
    if (hit === undefined) known.set(key, (hit = secret.has(hash(run))));
    if (hit) problems.push(`${path.relative(ROOT, f)}: "${key}…"`);
  }
}

// School prices are given on request: no page outside HQ may load a script that holds them.
if (!custom) {
  const chunks = path.join(ROOT, ".next/static/chunks");
  const priced = walk(chunks, (n) => n.endsWith(".js")).filter((f) => /schoolPrice\\?["']?:/.test(fs.readFileSync(f, "utf8"))).map((f) => path.basename(f));
  const app = path.join(ROOT, ".next/server/app");
  for (const f of walk(app, (n) => n.endsWith(".html"))) {
    if (path.relative(app, f).startsWith("hq")) continue;
    const html = fs.readFileSync(f, "utf8");
    for (const name of priced) if (html.includes(name)) problems.push(`${path.relative(ROOT, f)}: loads the school prices (${name})`);
  }
}

if (problems.length) {
  console.error(`✗ Leak test failed, ${problems.length} problem(s):\n${[...new Set(problems)].slice(0, 25).map((p) => `  ${p}`).join("\n")}`);
  process.exit(1);
}
console.log(`✓ Leak test: 0 leaks in ${files.length} files (${secret.size} private lines checked)`);
