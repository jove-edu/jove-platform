import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CartToastLazy } from "@/components/site/shop/CartToastLazy";
import { PurchasePanel } from "@/components/site/shop/PurchasePanel";
import { toShopProduct } from "@/components/site/shop/catalog";
import { accentVars } from "@/components/site/kits/accent";
import { Breadcrumbs, JsonLd, PriceBlock, SamplePlaybook, SchoolStrip } from "@/components/site/kits/parts";
import { BoxLabel } from "@/components/site/kits/BoxLabel";
import { ProjectCard } from "@/components/site/kits/ProjectCard";
import { ProjectPicture } from "@/components/site/kits/ProjectPicture";
import { frameworkOf, getKitPage, kitPages, sampleOf, toCard, toLabel, topicOf } from "@/lib/kits";
import { getPublicProducts } from "@/lib/public-data";
import { CHECKOUT_LIVE } from "@/lib/shop";
import { site } from "@/lib/site";

type Params = { params: Promise<{ kit: string }> };

export const revalidate = 86400;
export const dynamicParams = false;
export const generateStaticParams = () => kitPages.map((k) => ({ kit: k.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const kit = getKitPage((await params).kit);
  if (!kit) return {};
  const title = `${kit.product} for ${kit.grades}: ${kit.projects.length} projects`;
  const description = `${kit.tagline} ${kit.projects.length} projects for ${kit.grades}, ages ${kit.ages}. See every project and one free sample in full.`;
  return { title, description, alternates: { canonical: `/kits/${kit.slug}` }, openGraph: { title, description, url: `/kits/${kit.slug}`, images: ["/brand/og-image.jpg?v=2"] } };
}

const H2 = "text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-graphite";

export default async function KitPageRoute({ params }: Params) {
  const kit = getKitPage((await params).kit);
  if (!kit) notFound();
  const product = (await getPublicProducts()).find((p) => p.slug === kit.slug);
  const sample = sampleOf(kit);
  // the preview: the sample's neighbours in order, guided projects first
  const preview = kit.projects.filter((p) => p !== sample).slice(0, 8);
  const topics = [...new Set(kit.projects.map(topicOf).filter((t): t is string => !!t))];
  const url = `${site.url}/kits/${kit.slug}`;

  return (
    <div style={accentVars(kit.accent)}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          "@id": `${url}#product`,
          name: kit.product,
          description: kit.tagline,
          url,
          brand: { "@type": "Brand", name: site.name },
          audience: { "@type": "PeopleAudience", suggestedMinAge: Number(kit.ages.match(/\d+/)?.[0]) },
          offers: { "@type": "Offer", price: kit.mrp, priceCurrency: "INR", availability: `https://schema.org/${CHECKOUT_LIVE ? "InStock" : "OutOfStock"}`, url },
        }}
      />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: kit.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />

      <section className="bp-grid pb-16 pt-24 sm:pb-24 sm:pt-28">
        <div className="container-bp">
          <Breadcrumbs items={[{ name: kit.name, href: `/kits/${kit.slug}` }]} />
          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <BoxLabel kit={toLabel(kit)} />
            </div>
            <div className="lg:col-span-5">
              <h1 className="text-3xl font-bold tracking-[-0.025em] sm:text-4xl">{kit.product}</h1>
              <p className="mt-2 text-lg text-charcoal">
                {kit.grades}, ages {kit.ages}
              </p>
              <div className="mt-6">
                <PriceBlock mrp={kit.mrp} />
              </div>
              <div className="mt-6">
                {product && <PurchasePanel product={toShopProduct(product)} />}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="box" className="border-t border-graphite/20 bg-paper-50 py-16 sm:py-20">
        <div className="container-bp grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="box" className={H2}>
              What&rsquo;s in the box
            </h2>
            <p className="mt-4 leading-relaxed text-charcoal">One box holds the parts for all {kit.projects.length} projects. Parts are used again from one project to the next.</p>
          </div>
          <ul className="grid border-t border-graphite sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
            {kit.components.map((c) => (
              <li key={c} className="border-b border-dashed border-graphite/30 py-3 text-graphite">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="projects" className="border-t border-graphite/20 py-16 sm:py-20">
        <div className="container-bp">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="projects" className={H2}>
              {kit.projects.length} things to build
            </h2>
            <Button href={`/kits/${kit.slug}/projects`} variant="secondary" arrow>
              See all {kit.projects.length} projects
            </Button>
          </div>
          <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {preview.map((p) => (
              <li key={p.id}>
                <ProjectCard project={toCard(p)} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {sample && (
        <section aria-labelledby="sample" className="border-t border-graphite/20 bg-paper-50 py-16 sm:py-20">
          <div className="container-bp">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-semibold text-[var(--accent-text)]">Free sample, complete</p>
                <h2 id="sample" className={`mt-2 ${H2}`}>
                  {sample.title}
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-charcoal">
                  {sample.problem} {sample.concept}
                </p>
                <p className="mt-4 text-sm text-charcoal">
                  <strong className="text-graphite">Parts:</strong> {sample.parts.join(", ")}
                </p>
                {sample.safety && (
                  <p className="mt-4 text-sm text-graphite">
                    <strong>Safety:</strong> {sample.safety}
                  </p>
                )}
              </div>
              <ProjectPicture image={sample.image} id={sample.id} parts={sample.parts} sizes="(min-width: 1024px) 40vw, 92vw" className="border border-graphite/25 lg:col-span-5" />
            </div>
            <div className="mt-12">
              <SamplePlaybook project={sample} />
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="learn" className="border-t border-graphite/20 py-16 sm:py-20">
        <div className="container-bp grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="learn" className={H2}>
              What your child learns
            </h2>
            <ul className="mt-6 space-y-3">
              {kit.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-graphite">
                  <Check className="mt-1 size-4 shrink-0 text-[var(--accent-text)]" aria-hidden /> {o}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight">Where it meets school</h3>
            <p className="mt-3 text-charcoal">{frameworkOf(kit)}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {topics.map((t) => (
                <li key={t} className="rounded-[var(--radius-xs)] border border-graphite/30 bg-paper-50 px-3 py-1.5 text-sm text-graphite">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-charcoal">This is our own mapping, not an endorsement by any board.</p>
          </div>
        </div>
      </section>

      <section aria-label="Safety and details" className="border-t border-graphite/20 bg-paper-50 py-16 sm:py-20">
        <div className="container-bp grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className={H2}>Safety</h2>
            <ul className="mt-6 space-y-4">
              {kit.warnings.map((w) => (
                <li key={w} className="flex gap-3 border-l-4 border-warn bg-paper px-4 py-3 font-medium leading-relaxed text-graphite">
                  <AlertTriangle className="mt-0.5 size-5 shrink-0 text-warn" aria-hidden /> {w}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={H2}>Details</h2>
            <dl className="mt-6 border-t border-graphite">
              {[["Ages", kit.ages], ["Class", kit.grades.replace("Class ", "")], ...kit.specs].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-dashed border-graphite/30 py-3">
                  <dt className="text-charcoal">{k}</dt>
                  <dd className="text-graphite">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq" className="border-t border-graphite/20 py-16 sm:py-20">
        <div className="container-bp max-w-4xl!">
          <h2 id="faq" className={H2}>
            Questions parents ask
          </h2>
          <div className="mt-6 border-t border-graphite">
            {kit.faq.map(([q, a]) => (
              <details key={q} className="border-b border-graphite/25">
                <summary className="min-h-12 cursor-pointer py-4 text-lg font-semibold">{q}</summary>
                <p className="pb-5 leading-relaxed text-charcoal">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-charcoal">
            Something else?{" "}
            <Link href="/support" className="font-semibold text-graphite underline underline-offset-4">
              Ask us
            </Link>
          </p>
        </div>
      </section>
      <SchoolStrip kit={kit.name} />
      {CHECKOUT_LIVE && <CartToastLazy />}
    </div>
  );
}
