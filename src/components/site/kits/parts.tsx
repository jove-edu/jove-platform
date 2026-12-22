import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { KitProject } from "@/lib/kits";
import { formatINR } from "@/lib/utils";
import { CHECKOUT_LIVE } from "@/lib/shop";
import { site } from "@/lib/site";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export type Crumb = { name: string; href: string };

/** The trail above the title, with its search-engine version. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-charcoal">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
              {i === all.length - 1 ? (
                <span aria-current="page">{c.name}</span>
              ) : (
                <Link href={c.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${site.url}${c.href === "/" ? "" : c.href}` })) }} />
    </>
  );
}

export function PriceBlock({ mrp }: { mrp: number }) {
  return (
    <p>
      <span className="block font-mono text-3xl font-medium text-graphite">{formatINR(mrp)}</span>
      <span className="mt-1 block text-sm text-charcoal">{CHECKOUT_LIVE ? "MRP, GST included" : "Planned price, GST included. Not on sale yet."}</span>
    </p>
  );
}

/** The one project of each kit that is published in full. */
export function SamplePlaybook({ project: p }: { project: KitProject }) {
  if (!p.full) return null;
  const { steps, logic, test, extend, quiz } = p.full;
  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-7">
        <h3 className="text-xl font-bold tracking-tight">Steps</h3>
        <ol className="mt-4 border-t border-graphite">
          {steps.map((s, i) => (
            <li key={s} className="flex gap-4 border-b border-dashed border-graphite/30 py-4">
              <span className="w-6 shrink-0 font-mono text-sm leading-7 text-[var(--accent-text)]">{i + 1}</span>
              <span className="leading-7 text-graphite">{s}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="min-w-0 space-y-8 lg:col-span-5">
        <div>
          <h3 className="text-xl font-bold tracking-tight">How it works</h3>
          {/* scrollable by keyboard when a line of code is wider than the screen */}
          <pre tabIndex={0} aria-label="How it works" role="region" className="mt-4 overflow-x-auto border border-graphite/30 bg-paper-50 p-4 font-mono text-[13px] leading-6 text-graphite">
            {logic}
          </pre>
        </div>
        <div>
          <h3 className="text-xl font-bold tracking-tight">Test it</h3>
          <p className="mt-2 leading-relaxed text-charcoal">{test}</p>
        </div>
        <div>
          <h3 className="text-xl font-bold tracking-tight">Take it further</h3>
          <p className="mt-2 leading-relaxed text-charcoal">{extend}</p>
        </div>
        <div>
          <h3 className="text-xl font-bold tracking-tight">Quick quiz</h3>
          <div className="mt-3 border-t border-graphite/30">
            {quiz.map(([q, a]) => (
              <details key={q} className="border-b border-graphite/30">
                <summary className="min-h-11 cursor-pointer py-3 font-medium">{q}</summary>
                <p className="pb-4 text-charcoal">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SchoolStrip({ kit }: { kit?: string }) {
  return (
    <section className="bg-graphite text-paper">
      <div className="container-bp flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Teaching a class?</h2>
          <p className="mt-2 max-w-xl leading-relaxed text-paper/80">Order {kit ? `${kit} kits` : "kits"} for the whole class, and we train your teachers on campus to teach with them.</p>
        </div>
        <Link href="/schools" className="inline-flex min-h-12 shrink-0 items-center rounded-[var(--radius-sm)] bg-paper px-6 font-semibold text-graphite hover:bg-white">
          JOVE for schools
        </Link>
      </div>
    </section>
  );
}
