/**
 * The shop helpers the browser may load. Only types come from business.ts here: the module itself holds the
 * school prices, which are given on request. Everything that needs it is in catalog.ts, for the server.
 */
import type { GradeBandId, KitId } from "@/lib/content/business";
import { labs, type LabMeta } from "@/lib/content/labs";

/** Serializable product passed to client components. */
export interface ShopProduct {
  id: string;
  slug: string;
  name: string;
  category: string;
  kitId?: KitId;
  price: number;
  compareAt?: number;
  stock?: number;
  status: string;
  available: boolean;
  grades?: string;
  image?: string;
  short?: string;
  bands: GradeBandId[];
  labSlugs: string[];
}

/** Which free Virtual Labs each kit pairs with. */
export const KIT_LABS: Record<KitId, string[]> = {
  spark: ["robot-buddy"],
  explorer: ["first-led"],
  builder: ["blink"],
  innovator: ["blink"],
};

export function labsFor(kitId: KitId | undefined): LabMeta[] {
  if (!kitId) return [];
  return KIT_LABS[kitId].map((slug) => labs.find((l) => l.slug === slug)).filter((l): l is LabMeta => !!l);
}

/** Percentage saved vs the compare-at price, or null when there is no real saving. */
export function savingsPct(price: number, compareAt?: number): number | null {
  if (!compareAt || compareAt <= price || price <= 0) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

/** "Grades 1–2 · Ages 6–8" → ["Grades 1–2", "Ages 6–8"] */
export function splitGrades(grades?: string): string[] {
  return (grades || "").split("·").map((s) => s.trim()).filter(Boolean);
}

/** Only same-origin paths go through next/image; anything else renders as a plain <img>. */
export function isLocalImage(src?: string): src is string {
  return !!src && src.startsWith("/") && !src.startsWith("//");
}
