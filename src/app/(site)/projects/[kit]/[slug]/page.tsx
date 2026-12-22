import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { accentVars } from "@/components/site/kits/accent";
import { Breadcrumbs, JsonLd, SamplePlaybook } from "@/components/site/kits/parts";
import { Badge, ProjectCard } from "@/components/site/kits/ProjectCard";
import { ProjectPicture } from "@/components/site/kits/ProjectPicture";
import { allProjects, getKitPage, getProject, relatedTo, sampleOf, toCard } from "@/lib/kits";
import { CHECKOUT_LIVE } from "@/lib/shop";
import { site } from "@/lib/site";
import { formatINR } from "@/lib/utils";

type Params = { params: Promise<{ kit: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => allProjects.map((p) => ({ kit: p.kit, slug: p.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { kit, slug } = await params;
  const p = getProject(kit, slug);
  if (!p) return {};
  const images = [p.image ? `${p.image.src}.jpg` : "/brand/og-image.jpg?v=2"];
  return {
    title: p.seo.title,
    description: p.seo.meta,
    alternates: { canonical: p.path },
    openGraph: { type: "article", title: p.seo.title, description: p.seo.meta, url: p.path, images },
    twitter: { card: "summary_large_image", title: p.seo.title, description: p.seo.meta, images },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { kit: kitSlug, slug } = await params;
  const kit = getKitPage(kitSlug);
  const p = getProject(kitSlug, slug);
  if (!kit || !p) notFound();
  const sample = sampleOf(kit);
  const facts: [string, string][] = [["Kit", kit.name], ["Class", kit.grades.replace("Class ", "")], ["Ages", kit.ages]];
  if (p.level) facts.push(["Level", p.level]);
  if (p.periods) facts.push(["Time", `${p.periods} class period${p.periods > 1 ? "s" : ""}`]);
  if (p.curriculum) facts.push(["Maps to", p.curriculum]);

  return (
    <div style={accentVars(kit.accent)}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: p.title,
          description: p.problem,
          url: `${site.url}${p.path}`,
          educationalLevel: kit.grades,
          learningResourceType: p.type === "guided" ? "Guided project" : "Design challenge",
          inLanguage: "en-IN",
          isAccessibleForFree: p.sample,
          ...(p.concept ? { teaches: p.concept } : {}),
          ...(p.image ? { image: `${site.url}${p.image.src}.jpg` } : {}),
          isPartOf: { "@type": "Product", "@id": `${site.url}/kits/${kit.slug}#product`, name: kit.product, url: `${site.url}/kits/${kit.slug}` },
        }}
      />
      <article className="container-bp pb-16 pt-24 sm:pt-28">
        <Breadcrumbs items={[{ name: kit.name, href: `/kits/${kit.slug}` }, { name: "Projects", href: `/kits/${kit.slug}/projects` }, { name: p.title, href: p.path }]} />
        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ProjectPicture image={p.image} id={p.id} parts={p.parts} sizes="(min-width: 1024px) 55vw, 92vw" priority className="rounded-[var(--radius-sm)] border border-graphite/25" />
          </div>
          <div className="lg:col-span-5">
            <p className="flex flex-wrap gap-1.5">
              <Badge>{p.id}</Badge>
              <Badge>{p.type === "guided" ? "Guided" : "Challenge"}</Badge>
              {p.sample && <Badge solid>Free sample</Badge>}
            </p>
            <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.03em]">{p.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-graphite">{p.problem}</p>
            <dl className="mt-7 border-t border-graphite">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-dashed border-graphite/30 py-2.5">
                  <dt className="text-charcoal">{k}</dt>
                  <dd className="text-graphite">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-graphite/20 pt-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight">{p.concept ? "The idea behind it" : "How a challenge works"}</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-charcoal">{p.concept ?? "There are no steps to follow. Your child gets the problem and a list of parts, plans a solution, builds it and tests it. The challenge card in the box has a hint for when they get stuck."}</p>
            {p.safety && (
              <p className="mt-6 max-w-2xl border-l-4 border-warn bg-paper-50 px-4 py-3 leading-relaxed text-graphite">
                <strong>Safety:</strong> {p.safety}
              </p>
            )}
          </div>
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-tight">Parts used</h2>
            <ul className="mt-3 border-t border-graphite">
              {p.parts.map((x) => (
                <li key={x} className="border-b border-dashed border-graphite/30 py-2.5">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {p.full ? (
          <section aria-label="The full project" className="mt-14 border-t border-graphite/20 pt-12">
            <SamplePlaybook project={p} />
          </section>
        ) : null}

        <aside className="mt-14 flex flex-col gap-6 border border-graphite bg-paper-50 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-4">
            <BookOpen className="mt-1 size-6 shrink-0 text-[var(--accent-text)]" aria-hidden />
            <div>
              <h2 className="text-xl font-bold tracking-tight">{p.full ? `This is one of ${kit.projects.length} projects in ${kit.name}` : p.type === "guided" ? "Full steps and circuit are in the printed guide" : "The challenge card is in the box"}</h2>
              <p className="mt-2 max-w-2xl leading-relaxed text-charcoal">
                {formatINR(kit.mrp)} including GST{CHECKOUT_LIVE ? "." : " is the planned price. The kit is not on sale yet."}{" "}
                {!p.sample && sample && (
                  <Link href={sample.path} className="font-medium text-graphite underline underline-offset-4">
                    Read a free sample project
                  </Link>
                )}
              </p>
            </div>
          </div>
          <Button href={`/kits/${kit.slug}${CHECKOUT_LIVE ? "" : "#waitlist"}`} size="lg" className="shrink-0">
            {CHECKOUT_LIVE ? `See the ${kit.name} kit` : "Join the waitlist"}
          </Button>
        </aside>

        <section aria-labelledby="related" className="mt-16">
          <h2 id="related" className="text-2xl font-bold tracking-tight">
            Uses similar parts
          </h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTo(p).map((r) => (
              <li key={r.id}>
                <ProjectCard project={toCard(r)} />
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
