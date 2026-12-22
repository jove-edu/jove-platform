/** The kit content pipeline, tested on made-up kits so it runs anywhere: node --test scripts/content/content.test.mjs */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import sharp from "sharp";
import { KITS } from "./lib.mjs";

sharp.cache(false); // otherwise Windows keeps the test pictures open and they cannot be deleted
const here = import.meta.dirname;
const temps = [];
after(() => temps.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

const STEP = "Glue the purple wing onto the seventh cardboard feather";
const kitFile = (slug) => ({
  slug, name: slug, accent: "#123456", grades: "Class 1", ages: "6 years", tagline: "A test kit",
  outcomes: ["Build a thing"], specs: [["Power", "AA cells"]], faq: [["Is it a test?", "Yes."]],
  components: [{ part: "Clip", qty: 2, cost: 40, usedIn: "P01" }],
  pricing: { note: "Each box costs us exactly forty rupees to assemble" },
  projects: [
    { id: "P01", type: "guided", title: "Paper Bird", problem: "Birds need wings.", concept: "Wings push air.", parts: ["Clip"], level: "Starter", periods: 2, curriculum: "Science", image: "img/p01.jpg", steps: [STEP], logic: "x", test: "x", extend: "x", quiz: [["Q", "A"]], hint: "x" },
    { id: "C01", type: "challenge", title: "My Own Invention", problem: "A problem at home.", parts: ["Clip"], image: "img/c01.jpg", success: "x" },
  ],
});
const override = () => ({ sample: null, holdImages: null, imageKind: {}, warnings: ["Small parts."], specs: {}, faq: {}, hideComponents: [] });

async function run(change = () => {}, over = () => {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "jove-content-"));
  temps.push(dir);
  const out = path.join(dir, "out");
  fs.mkdirSync(path.join(dir, "overrides"));
  for (const slug of KITS) {
    const kit = kitFile(slug);
    const o = override();
    if (slug === "jugnu") {
      change(kit);
      over(o);
    }
    fs.mkdirSync(path.join(dir, "source", slug, "img"), { recursive: true });
    fs.writeFileSync(path.join(dir, "source", slug, "kit.json"), JSON.stringify(kit));
    fs.writeFileSync(path.join(dir, "overrides", `${slug}.json`), JSON.stringify(o));
  }
  await sharp({ create: { width: 960, height: 720, channels: 3, background: "#888" } }).withExif({ IFD0: { Copyright: "secret-exif" } }).jpeg().toFile(path.join(dir, "source/jugnu/img/p01.jpg"));
  const res = spawnSync(process.execPath, [path.join(here, "export.mjs"), "--source", path.join(dir, "source"), "--overrides", path.join(dir, "overrides"), "--out", out], { encoding: "utf8" });
  return { out, code: res.status, log: res.stdout + res.stderr, kit: () => JSON.parse(fs.readFileSync(path.join(out, "jugnu.json"), "utf8")) };
}
const leak = (out) => {
  const res = spawnSync(process.execPath, [path.join(here, "leak-test.mjs"), out, "--fingerprints", path.join(out, "private-fingerprints.json")], { encoding: "utf8" });
  return { code: res.status, log: res.stdout + res.stderr };
};

test("a clean export passes and holds no private text", async () => {
  const r = await run();
  assert.equal(r.code, 0, r.log);
  assert.ok(!JSON.stringify(r.kit()).includes("purple wing"));
  assert.ok(!JSON.stringify(r.kit()).includes("cost"));
  assert.equal(leak(r.out).code, 0);
});

test("a new field in kit.json stays private", async () => {
  const r = await run((k) => (k.projects[0].teacherNotes = "Nobody outside JOVE should read this sentence"));
  assert.equal(r.code, 0, r.log);
  assert.ok(!("teacherNotes" in r.kit().projects[0]));
});

for (const [name, text] of [
  ["plain", STEP],
  ["HTML-escaped", STEP.replace("purple", "&quot;purple&quot;")],
  ["inside script JSON", `{\\"a\\":\\"${STEP}\\\\n\\"}`],
  ["costs", "Each box costs us exactly forty rupees to assemble"],
]) {
  test(`the leak test fails on private text in a page (${name})`, async () => {
    const r = await run();
    fs.writeFileSync(path.join(r.out, "page.html"), `<p>Hello there ${text} and more</p>`);
    const l = leak(r.out);
    assert.equal(l.code, 1, l.log);
    assert.match(l.log, /page\.html/);
  });
}

test("the leak test fails on a private field in the public records", async () => {
  const r = await run();
  const kit = r.kit();
  kit.projects[0].steps = ["x"];
  fs.writeFileSync(path.join(r.out, "jugnu.json"), JSON.stringify(kit));
  assert.match(leak(r.out).log, /private field "steps"/);
});

test("the leak test fails on a copied kit.json", async () => {
  const r = await run();
  fs.writeFileSync(path.join(r.out, "kit.json"), "{}");
  assert.equal(leak(r.out).code, 1);
});

test("the free sample is published in full and the leak test allows it", async () => {
  const r = await run(undefined, (o) => (o.sample = "P01"));
  assert.deepEqual(r.kit().projects[0].full.steps, [STEP]);
});

test("a challenge cannot be the free sample", async () => {
  assert.equal((await run(undefined, (o) => (o.sample = "C01"))).code, 1);
});

test("the export stops on a missing title, a repeated title, and an unproven claim", async () => {
  assert.equal((await run((k) => delete k.projects[0].title)).code, 1);
  assert.match((await run((k) => (k.projects[1].title = "Paper Bird"))).log, /share the slug/);
  assert.match((await run((k) => (k.faq[0][1] = "Every project has a video."))).log, /public text breaks/);
});

test("pictures are resized without their hidden data, and can be held back", async () => {
  const r = await run();
  const img = r.kit().projects[0].image;
  assert.equal(img.kind, "ai-render");
  const files = fs.readdirSync(path.join(r.out, "images/jugnu"));
  assert.equal(files.length, 7);
  for (const f of files) assert.equal((await sharp(path.join(r.out, "images/jugnu", f)).metadata()).exif, undefined);
  assert.equal((await run(undefined, (o) => (o.holdImages = "wrong battery"))).kit().projects[0].image, null);
});
