import type { Metadata } from "next";
import Link from "next/link";
import { GridBackdrop } from "@/components/brand/Blueprint";
import { Booking } from "@/components/site/home/Booking";
import { Faq } from "@/components/site/home/Faq";
import { Founders } from "@/components/site/home/Founders";
import { Hero } from "@/components/site/home/Hero";
import { HowItWorks } from "@/components/site/home/HowItWorks";
import { LabsTeaser } from "@/components/site/home/LabsTeaser";
import { MediaPack } from "@/components/site/home/MediaPack";
import { Testimonials } from "@/components/site/home/Testimonials";
import { accentVars } from "@/components/site/kits/accent";
import { JsonLd } from "@/components/site/kits/parts";
import { BringProvide } from "@/components/site/programs/BringProvide";
import { PaymentTerms } from "@/components/site/programs/PaymentTerms";
import { SectionHeading } from "@/components/site/programs/SectionHeading";
import { faqs, joveDayRules, kits, teacherTraining, trainingRules } from "@/lib/content/business";
import { frameworkOf, kitPages, topicOf } from "@/lib/kits";
import { getPublishedTestimonials } from "@/lib/public-data";

export const revalidate = 86400;

const title = "Robotics and AI Kits for Schools, with Teacher Training";
const description = `JOVE kits for whole classes from Class 1 to 10, and ${teacherTraining.hours} hours of hands-on training for your teachers on your campus. See what each kit maps to and ask for a quote.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/schools" },
  openGraph: { title, description, url: "/schools", images: ["/brand/og-image.jpg?v=2"] },
};

export default async function SchoolsPage() {
  const testimonials = await getPublishedTestimonials();
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <Hero />
      <div id="after-hero" />
      <HowItWorks
        facts={{
          kitNames: kits.map((k) => k.name.replace(/^JOVE\s+/, "").replace(/\s+Kit$/, "")).join(", "),
          minimumKits: trainingRules.minimumKits,
          minimumTeachers: teacherTraining.minimumTeachers,
          hours: teacherTraining.hours,
        }}
      />

      <section id="curriculum" aria-labelledby="map-title" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
        <GridBackdrop />
        <div className="container-bp relative">
          <SectionHeading
            eyebrow="Kits by class"
            id="map-title"
            title={["What each class builds,", "and what it maps to."]}
            intro="This is our own mapping, not an endorsement by any board. Please check it against your current syllabus."
          />
          {/* phones: one block per kit, so nothing hides off the side of the screen */}
          <ul className="mt-10 space-y-4 md:hidden">
            {kitPages.map((k) => (
              <li key={k.slug} style={accentVars(k.accent)} className="border border-l-6 border-graphite/40 border-l-[var(--accent)] bg-paper-50 p-5">
                <h3 className="text-xl font-bold tracking-tight">
                  <Link href={`/kits/${k.slug}`} className="text-[var(--accent-text)] underline-offset-4 hover:underline">
                    {k.name}
                  </Link>
                </h3>
                <p className="mt-1 text-charcoal">
                  {k.grades}, {k.projects.length} projects
                </p>
                <p className="mt-3">{frameworkOf(k)}</p>
                <details className="mt-3 border-t border-dashed border-graphite/40">
                  <summary className="min-h-11 cursor-pointer py-3 font-medium">Topics</summary>
                  <p className="text-sm leading-relaxed text-charcoal">{[...new Set(k.projects.map(topicOf).filter(Boolean))].join(" · ")}</p>
                </details>
              </li>
            ))}
          </ul>
          <div tabIndex={0} role="region" aria-label="Kit and curriculum table" className="mt-12 hidden overflow-x-auto md:block border border-graphite bg-paper-50">
            <table className="w-full min-w-[52rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-graphite text-sm text-charcoal">
                  {["Kit", "Class", "Projects", "Maps to", "Topics"].map((h) => (
                    <th key={h} scope="col" className="px-5 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {kitPages.map((k) => (
                  <tr key={k.slug} style={accentVars(k.accent)} className="border-b border-dashed border-graphite/40 align-top last:border-0">
                    <th scope="row" className="border-l-6 border-[var(--accent)] px-5 py-5 text-xl font-bold tracking-tight">
                      <Link href={`/kits/${k.slug}`} className="whitespace-nowrap text-[var(--accent-text)] underline-offset-4 hover:underline">
                        {k.name}
                      </Link>
                    </th>
                    <td className="whitespace-nowrap px-5 py-5 font-mono">{k.grades.replace("Class ", "")}</td>
                    <td className="px-5 py-5 font-mono">{k.projects.length}</td>
                    <td className="px-5 py-5">{frameworkOf(k)}</td>
                    <td className="max-w-md px-5 py-5 text-sm leading-relaxed text-charcoal">{[...new Set(k.projects.map(topicOf).filter(Boolean))].join(" · ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-3xl leading-relaxed text-charcoal">
            School orders start at {trainingRules.minimumKits} kits. The price depends on the kits and the number, so we send it as a written quote with GST included.{" "}
            <a href="#book" className="font-semibold text-graphite underline underline-offset-4">
              Ask for a quote
            </a>
          </p>
        </div>
      </section>

      <section id="training" aria-labelledby="training-title" className="scroll-mt-20 border-t border-graphite/20 bg-paper-50 py-20 sm:py-28">
        <div className="container-bp">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="Teacher training" id="training-title" title={["Your teachers", "build it first."]} className="lg:block" />
              <p className="mt-6 leading-relaxed text-charcoal">
                {teacherTraining.price} plus GST, for {teacherTraining.minimumTeachers} teachers or more. It takes {teacherTraining.hours} hours, on your campus.
              </p>
            </div>
            <ul className="border-t border-graphite lg:col-span-7">
              {teacherTraining.includes.map((x) => (
                <li key={x} className="border-b border-dashed border-graphite/40 py-4 leading-relaxed">
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-14">
            <BringProvide />
          </div>
        </div>
      </section>

      <MediaPack />
      <LabsTeaser />

      <section aria-labelledby="terms-title" className="border-t border-graphite/20 bg-paper-50 py-20 sm:py-28">
        <div className="container-bp">
          <SectionHeading eyebrow="Payment" id="terms-title" title={["How payment works."]} intro={`${joveDayRules.advancePercent}% confirms the order. The balance is due within ${joveDayRules.balanceDueDays} days of the training.`} />
          <div className="mt-12">
            <PaymentTerms />
          </div>
        </div>
      </section>

      <Founders />
      <Testimonials items={testimonials} />
      <Faq faqs={faqs.map(({ q, a }) => ({ q, a }))} />
      <Booking />
    </>
  );
}
