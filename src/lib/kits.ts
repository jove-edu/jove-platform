import "server-only";
import drishti from "../../content/public/drishti.json";
import jugaad from "../../content/public/jugaad.json";
import jugnu from "../../content/public/jugnu.json";
import yantra from "../../content/public/yantra.json";
import { kits, type Kit } from "@/lib/content/business";

/**
 * The public kit content (content/public/*.json, written by scripts/content/export.mjs) joined with the prices.
 * Server only, so the four files never travel to the browser as a whole.
 */
export type KitSlug = Kit["slug"];
export type ImageKind = "ai-render" | "product-photo" | "lifestyle";

export interface KitProject {
  kit: string;
  id: string;
  slug: string;
  path: string;
  type: "guided" | "challenge";
  title: string;
  problem: string;
  concept: string | null;
  parts: string[];
  level: string | null;
  periods: number | null;
  curriculum: string | null;
  safety: string | null;
  image: { src: string; kind: ImageKind; alt: string } | null;
  seo: { title: string; meta: string };
  sample: boolean;
  /** only on the one free sample of each kit */
  full?: { steps: string[]; logic: string; test: string; extend: string; quiz: [string, string][] };
}

export interface KitPage {
  slug: KitSlug;
  name: string;
  accent: string;
  grades: string;
  ages: string;
  tagline: string;
  outcomes: string[];
  warnings: string[];
  specs: [string, string][];
  faq: [string, string][];
  components: string[];
  projects: KitProject[];
  /** full product name, e.g. "JOVE Jugnu Kit" */
  product: string;
  mrp: number;
}

const CONTENT = { jugnu, jugaad, yantra, drishti } as unknown as Record<KitSlug, Omit<KitPage, "product" | "mrp">>;

/** The four kits, youngest class first. */
export const kitPages: KitPage[] = kits.map((k) => ({ ...CONTENT[k.slug], slug: k.slug, product: k.name, mrp: k.mrp }));

export const getKitPage = (slug: string) => kitPages.find((k) => k.slug === slug);
export const allProjects = kitPages.flatMap((k) => k.projects);
export const getProject = (kit: string, slug: string) => getKitPage(kit)?.projects.find((p) => p.slug === slug);
export const sampleOf = (kit: KitPage) => kit.projects.find((p) => p.sample && p.full);

/** "NCERT Curiosity (Science, Class 6–8): motion and measurement" → "Motion and measurement" */
export function topicOf(p: KitProject) {
  const t = p.curriculum?.split(/:\s*/).slice(1).join(": ").trim();
  return t ? t[0].toUpperCase() + t.slice(1) : null;
}
/** the book or framework before the colon */
export const frameworkOf = (kit: KitPage) => kit.projects.find((p) => p.curriculum)?.curriculum?.split(":")[0].trim() ?? "";

/** Three projects that share the most parts with this one. */
export function relatedTo(p: KitProject, count = 3) {
  const mine = new Set(p.parts.map((x) => x.toLowerCase()));
  const score = (o: KitProject) => o.parts.filter((x) => mine.has(x.toLowerCase())).length + (o.type === p.type ? 0.5 : 0);
  return (getKitPage(p.kit)?.projects ?? [])
    .filter((o) => o.id !== p.id)
    .sort((a, b) => score(b) - score(a) || a.id.localeCompare(b.id))
    .slice(0, count);
}

/** What a gallery card needs: the only project data sent to the browser. */
export type ProjectCardData = Pick<KitProject, "kit" | "id" | "path" | "type" | "title" | "problem" | "parts" | "level" | "image" | "sample"> & { kitName: string; accent: string; topic: string | null };
export function toCard(p: KitProject): ProjectCardData {
  const kit = getKitPage(p.kit)!;
  const { kit: k, id, path, type, title, problem, parts, level, image, sample } = p;
  return { kit: k, id, path, type, title, problem, parts, level, image, sample, kitName: kit.name, accent: kit.accent, topic: topicOf(p) };
}

/** What the drawn box label needs: small enough to send to the browser. */
export type LabelData = Pick<KitPage, "slug" | "name" | "product" | "accent" | "grades" | "ages" | "tagline" | "mrp"> & { total: number; guided: number };
export function toLabel({ slug, name, product, accent, grades, ages, tagline, mrp, projects }: KitPage): LabelData {
  return { slug, name, product, accent, grades, ages, tagline, mrp, total: projects.length, guided: projects.filter((p) => p.type === "guided").length };
}
