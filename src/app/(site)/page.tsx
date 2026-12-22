import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ClassPicker } from "@/components/site/home/ClassPicker";
import { accentVars } from "@/components/site/kits/accent";
import { JsonLd, SchoolStrip } from "@/components/site/kits/parts";
import { ProjectCard } from "@/components/site/kits/ProjectCard";
import { allProjects, kitPages, sampleOf, toCard, toLabel } from "@/lib/kits";
import { CHECKOUT_LIVE } from "@/lib/shop";
import { site } from "@/lib/site";
import { formatINR } from "@/lib/utils";

const title = "JOVE: Robotics and AI Kits for Class 1 to 10";
const description = `Four robotics and AI kits, one for each stage from Class 1 to Class 10, with ${allProjects.length} projects between them. Pick your child's class, see everything the kit builds and read a full project free.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: site.name, title, description, locale: "en_IN", images: [{ url: "/brand/og-image.jpg?v=2", alt: "JOVE — Building real-world skills through Robotics & AI" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/brand/og-image.jpg?v=2"] },
};

const H2 = "text-[clamp(1.9rem,1.2rem+2.6vw,3.25rem)] font-bold leading-[1.04] tracking-[-0.03em] text-graphite";

export default function HomePage() {
  const samples = kitPages.map(sampleOf).filter((p) => !!p);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${site.url}/#organization`,
              name: site.name,
              alternateName: site.expansion,
              url: site.url,
              logo: `${site.url}/brand/icon-512.png`,
              description: site.description,
              areaServed: "IN",
              founder: site.founders.map((f) => ({ "@type": "Person", name: f.name, jobTitle: f.role })),
              ...(site.contact.email ? { email: site.contact.email } : {}),
              ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
            },
            { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, inLanguage: "en-IN", publisher: { "@id": `${site.url}/#organization` } },
          ],
        }}
      />

      <section className="bp-grid pb-16 pt-28 sm:pb-24 sm:pt-32">
        <div className="container-bp">
          <ClassPicker kits={kitPages.map(toLabel)} live={CHECKOUT_LIVE} />
        </div>
      </section>

      <section id="kits" aria-labelledby="kits-title" className="scroll-mt-20 border-t border-graphite/20 bg-paper-50 py-16 sm:py-24">
        <div className="container-bp">
          <h2 id="kits-title" className={H2}>
            Four kits, Class 1 to 10
          </h2>
          <ul className="mt-10 grid border-l border-t border-graphite sm:grid-cols-2 xl:grid-cols-4">
            {kitPages.map((k) => (
              <li key={k.slug} style={accentVars(k.accent)} className="group relative flex flex-col border-b border-r border-graphite bg-paper p-6 transition-colors hover:bg-white">
                <span aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-[var(--accent)]" />
                <p className="mt-2 text-charcoal">
                  {k.grades}, ages {k.ages}
                </p>
                <h3 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[var(--accent-text)]">
                  <Link href={`/kits/${k.slug}`} className="after:absolute after:inset-0">
                    {k.name}
                  </Link>
                </h3>
                <p className="mt-3 leading-relaxed text-graphite">{k.tagline}</p>
                <ul className="mt-5 flex-1 border-t border-dashed border-graphite/40 text-sm">
                  {k.projects.slice(0, 3).map((p) => (
                    <li key={p.id} className="border-b border-dashed border-graphite/40 py-2">
                      {p.title}
                    </li>
                  ))}
                  <li className="py-2 text-charcoal">and {k.projects.length - 3} more</li>
                </ul>
                <p className="mt-5 flex items-center justify-between font-mono text-xl">
                  {formatINR(k.mrp)} <ArrowRight className="size-5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
                </p>
              </li>
            ))}
          </ul>
          {!CHECKOUT_LIVE && <p className="mt-5 text-charcoal">Planned prices, GST included. The kits are not on sale yet. Join a kit&rsquo;s waitlist and we will tell you when it is.</p>}
        </div>
      </section>

      <section aria-labelledby="samples-title" className="border-t border-graphite/20 py-16 sm:py-24">
        <div className="container-bp">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 id="samples-title" className={H2}>
                Read one before you buy
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal">One project from every kit is here in full: the steps, how it works, the test and the quiz.</p>
            </div>
            <Button href="/projects" variant="secondary" arrow>
              All {allProjects.length} projects
            </Button>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {samples.map((p) => (
              <li key={p.path}>
                <ProjectCard project={toCard(p)} showKit />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="inside-title" className="border-t border-graphite/20 bg-paper-50 py-16 sm:py-24">
        <div className="container-bp grid gap-10 lg:grid-cols-12">
          <h2 id="inside-title" className={`${H2} lg:col-span-5`}>
            What you get in every box
          </h2>
          <dl className="border-t border-graphite lg:col-span-7">
            {[
              ["Parts for every project", "Lights, sensors, motors and boards your child uses again and again, from the first project to the last."],
              ["A printed guide", "Guided projects teach one idea at a time. Challenges then give a problem and leave the solution to your child."],
              ["Links to school", "Each guided project names the syllabus topic it maps to, so you can see where it fits."],
              ["Help when it does not work", "Every project has its own help page, and you can send us a photo of the build."],
            ].map(([t, d]) => (
              <div key={t} className="grid gap-1 border-b border-dashed border-graphite/40 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-bold">{t}</dt>
                <dd className="leading-relaxed text-charcoal">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="bench-title" className="border-t border-graphite/20 py-16 sm:py-20">
        <div className="container-bp flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="bench-title" className={H2}>
              No kit yet? Try the 3D bench
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal">Wire a battery, a light and a motor in your browser, switch on and see if it works. It is free and needs no sign-up.</p>
          </div>
          <Button href="/labs" size="lg" variant="secondary" arrow className="shrink-0">
            Open the bench
          </Button>
        </div>
      </section>
      <SchoolStrip />
    </>
  );
}
