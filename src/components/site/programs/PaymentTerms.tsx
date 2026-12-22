import { joveDayRules, teacherTraining, trainingRules } from "@/lib/content/business";
import { Reveal } from "@/components/site/Reveal";
import { cn, pad2 } from "@/lib/utils";

/* ── Payment terms ────────────────────────────────────────────────────── */

const paySteps = [
  { k: "Quote", t: "Written quote", d: "Kits by kind and number, teachers to train, GST shown line by line. Nothing is booked until you agree." },
  { k: "Order", t: `${joveDayRules.advancePercent}% advance`, d: `Pay ${joveDayRules.advancePercent}% of the order to confirm it. We dispatch the kits and fix the training date.` },
  { k: "Training", t: "Kits in, teachers trained", d: `The kits arrive and we train your teachers on campus in ${teacherTraining.hours} hours, with the film crew.` },
  { k: `Day + ${joveDayRules.balanceDueDays}`, t: "Balance due", d: `The remaining ${100 - joveDayRules.advancePercent}% within ${joveDayRules.balanceDueDays} days of the training.` },
];

const payNotes = [
  { t: "GST", d: `Kit prices include GST. Training is priced before GST; ${joveDayRules.gstPercent}% is added on the tax invoice. Your CA can confirm how it applies to your institution.` },
  { t: "Minimums", d: `School orders start at ${trainingRules.minimumKits} kits in one order. A training is for ${teacherTraining.minimumTeachers} teachers or more.` },
  { t: "Bank transfer or UPI", d: "Pay against our invoice by bank transfer or UPI. Every payment is acknowledged with a receipt." },
];

export function PaymentTerms() {
  return (
    <div className="space-y-10">
      <ol className="relative grid gap-4 md:grid-cols-4">
        <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden border-t border-dashed border-graphite/30 md:block" />
        {paySteps.map((s, i) => (
          <Reveal as="li" key={s.k} delay={i * 0.08} className="relative">
            <span className={cn("relative grid size-11 place-items-center rounded-full border font-mono text-xs", i === 1 || i === 3 ? "border-graphite bg-graphite text-paper" : "border-graphite/30 bg-paper text-graphite")}>{pad2(i + 1)}</span>
            <p className="annot mt-4 text-blueprint">{s.k}</p>
            <p className="mt-1 text-lg font-bold tracking-tight text-graphite">{s.t}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-charcoal">{s.d}</p>
          </Reveal>
        ))}
      </ol>
      <div className="grid gap-4 md:grid-cols-3">
        {payNotes.map((n, i) => (
          <Reveal key={n.t} delay={i * 0.06}>
            <div className="relative h-full rounded-[var(--radius-md)] border border-graphite/15 bg-paper-50 p-5">
              <p className="text-sm font-semibold text-graphite">{n.t}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal">{n.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
