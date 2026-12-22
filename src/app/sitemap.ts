import type { MetadataRoute } from "next";
import { AREAS } from "@/lib/content/areas";
import { allProjects, kitPages } from "@/lib/kits";
import { site } from "@/lib/site";
import { LEGAL_UPDATED_ISO } from "@/components/site/legal/LegalLayout";

type Entry = MetadataRoute.Sitemap[number];

/** Public, indexable pages. Private areas (/hq, /api, /cart, /verify/<code>) are deliberately left out. */
const STATIC_ROUTES: { path: string; priority: number; changeFrequency: Entry["changeFrequency"] }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/projects", priority: 0.8, changeFrequency: "monthly" },
  { path: "/schools", priority: 0.9, changeFrequency: "monthly" },
  { path: "/support", priority: 0.5, changeFrequency: "monthly" },
  { path: "/labs", priority: 0.8, changeFrequency: "weekly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/areas", priority: 0.7, changeFrequency: "monthly" },
  { path: "/testimonials", priority: 0.5, changeFrequency: "weekly" },
  { path: "/careers", priority: 0.5, changeFrequency: "monthly" },
  { path: "/verify", priority: 0.3, changeFrequency: "yearly" },
];

const LEGAL_ROUTES = ["/privacy", "/terms", "/refund-policy", "/shipping-policy"];
const LEGAL_UPDATED = new Date(LEGAL_UPDATED_ISO);

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/+$/, "");
  const url = (path: string) => `${base}${path}`;

  const entries: MetadataRoute.Sitemap = STATIC_ROUTES.map((r) => ({
    url: url(r.path || "/"),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  for (const a of AREAS) {
    entries.push({ url: url(`/areas/${a.slug}`), changeFrequency: "monthly", priority: 0.6 });
  }

  for (const k of kitPages) {
    entries.push({ url: url(`/kits/${k.slug}`), changeFrequency: "weekly", priority: 0.9 });
    entries.push({ url: url(`/kits/${k.slug}/projects`), changeFrequency: "monthly", priority: 0.7 });
  }

  for (const p of allProjects) {
    entries.push({ url: url(p.path), changeFrequency: "monthly", priority: 0.6 });
  }

  for (const path of LEGAL_ROUTES) {
    entries.push({ url: url(path), lastModified: LEGAL_UPDATED, changeFrequency: "yearly", priority: 0.3 });
  }

  return entries;
}
