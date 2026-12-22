import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/site/kits/parts";
import { kitPages } from "@/lib/kits";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Help with your kit",
  description: "Stuck on a project, or a part is missing or broken? Find your project's help page or message JOVE.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  const wa = whatsappLink("Hi JOVE, I need help with my kit. Kit: … Project number: …");
  const { email, phone } = site.contact;
  return (
    <div className="container-bp pb-24 pt-24 sm:pt-28">
      <Breadcrumbs items={[{ name: "Support", href: "/support" }]} />
      <h1 className="mt-6 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">Help with your kit</h1>
      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-5">
          <section>
            <h2 className="text-2xl font-bold tracking-tight">Message us</h2>
            <p className="mt-3 leading-relaxed text-charcoal">Tell us the kit and the project number, such as Jugaad P03, and send a photo of the build. A parent or teacher should write, not the child.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {wa && (
                <Button href={wa} external>
                  Message on WhatsApp
                </Button>
              )}
              <Button href="/contact?type=general" variant="secondary">
                Write to us
              </Button>
            </div>
            {(phone || email) && <p className="mt-4 text-sm text-charcoal">{[phone, email].filter(Boolean).join(" · ")}</p>}
          </section>
          <section>
            <h2 className="text-2xl font-bold tracking-tight">Missing or broken part</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-charcoal">
              <li>Check the parts list on your kit&rsquo;s page.</li>
              <li>Take a photo of the part, or of the box if something is missing.</li>
              <li>Send it to us within 7 days of delivery and we replace the part.</li>
            </ol>
            <p className="mt-3">
              <Link href="/refund-policy" className="font-semibold underline underline-offset-4">
                Refunds and cancellation
              </Link>
            </p>
          </section>
        </div>
        <section className="lg:col-span-7">
          <h2 className="text-2xl font-bold tracking-tight">Find your project</h2>
          <p className="mt-3 text-charcoal">The number is at the top of the page in your guide.</p>
          <div className="mt-5 border-t border-graphite">
            {kitPages.map((k) => (
              <details key={k.slug} className="border-b border-graphite/30">
                <summary className="min-h-12 cursor-pointer py-4 text-lg font-semibold">
                  {k.name} <span className="text-sm font-normal text-charcoal">{k.grades}</span>
                </summary>
                <ul className="grid pb-5 sm:grid-cols-2">
                  {k.projects.map((p) => (
                    <li key={p.id}>
                      <Link href={`/support/${k.slug}/${p.id}`} prefetch={false} className="flex min-h-11 items-center gap-3 underline-offset-4 hover:underline">
                        <span className="w-9 font-mono text-sm text-charcoal">{p.id}</span> {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
