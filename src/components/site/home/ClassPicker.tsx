"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { BoxLabel } from "@/components/site/kits/BoxLabel";
import { accentVars } from "@/components/site/kits/accent";
import { track } from "@/lib/analytics";
import type { LabelData } from "@/lib/kits";
import { cn, formatINR } from "@/lib/utils";

/** "Class 3–5" → [3, 5] */
const span = (grades: string) => grades.match(/\d+/g)!.map(Number);
const kitFor = (kits: LabelData[], cls: number) => kits.find((k) => span(k.grades)[0] <= cls && cls <= span(k.grades)[1]) ?? kits[0];

/** The homepage opens with the one question that decides which kit fits. */
export function ClassPicker({ kits, live }: { kits: LabelData[]; live: boolean }) {
  const [cls, setCls] = useState(4);
  const kit = kitFor(kits, cls);
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-6">
        <h1 className="text-[clamp(2.5rem,1.4rem+4.6vw,5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-graphite">What class is your child in?</h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-charcoal">Each class has its own JOVE kit: one box of real electronic parts and at least 25 things to build with them.</p>
        <fieldset className="mt-8">
          <legend className="sr-only">Class</legend>
          <div className="grid grid-cols-5 border-l border-t border-graphite sm:grid-cols-10">
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => {
              const on = kitFor(kits, n).slug === kit.slug;
              return (
                <label key={n} style={accentVars(kitFor(kits, n).accent)} className="relative cursor-pointer">
                  <input
                    type="radio"
                    name="class"
                    value={n}
                    checked={cls === n}
                    onChange={() => {
                      setCls(n);
                      track("class_selected", { class: n, kit: kitFor(kits, n).slug });
                    }}
                    className="peer absolute inset-0 size-full cursor-pointer opacity-0"
                  />
                  <span
                    className={cn(
                      "grid h-14 place-items-center border-b border-r border-graphite bg-paper-50 font-mono text-xl text-graphite transition-colors peer-checked:bg-[var(--accent-text)] peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:-outline-offset-6 peer-focus-visible:outline-graphite peer-checked:peer-focus-visible:outline-white",
                      on ? "shadow-[inset_0_-5px_0_var(--accent)]" : "hover:bg-paper-200",
                    )}
                  >
                    {n}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <div aria-live="polite" className="mt-7">
          <p className="text-graphite">
            <strong className="text-lg">{kit.product}</strong> for {kit.grades}, ages {kit.ages}.
          </p>
          <p className="mt-1 text-charcoal">
            {formatINR(kit.mrp)} including GST{live ? "" : ", planned price. Not on sale yet."}
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={`/kits/${kit.slug}`} size="lg" arrow>
            See the {kit.name} kit
          </Button>
          <Button href={`/kits/${kit.slug}/projects`} size="lg" variant="secondary">
            What it builds
          </Button>
        </div>
      </div>
      <div className="lg:col-span-6">
        <BoxLabel kit={kit} />
      </div>
    </div>
  );
}
