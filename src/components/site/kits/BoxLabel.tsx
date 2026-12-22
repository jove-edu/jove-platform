import type { LabelData } from "@/lib/kits";
import { accentVars } from "./accent";

/** The kit drawn as a box label. It stands in for the box photo until there is a real one. */
export function BoxLabel({ kit }: { kit: LabelData }) {
  const counts: [number, string][] = [
    [kit.total, "projects"],
    [kit.guided, "guided"],
    [kit.total - kit.guided, "challenges"],
  ];
  return (
    <div style={accentVars(kit.accent)} className="border border-graphite bg-paper-50 shadow-[var(--shadow-lift)]">
      <div className="h-3 bg-[var(--accent)]" />
      <div className="p-6 sm:p-9">
        <p className="flex justify-between gap-4 font-mono text-xs text-charcoal">
          <span>JOVE</span>
          <span>{kit.grades}</span>
        </p>
        <p className="mt-6 text-[clamp(2.75rem,7vw,5rem)] font-bold leading-none tracking-[-0.045em] text-[var(--accent-text)]">{kit.name}</p>
        <p className="mt-4 max-w-md leading-relaxed text-graphite">{kit.tagline}</p>
        <dl className="mt-8 grid grid-cols-3 border-t border-graphite text-graphite">
          {counts.map(([n, label]) => (
            <div key={label} className="flex flex-col-reverse border-l border-dashed border-graphite/40 px-3 py-4 first:border-l-0 first:pl-0">
              <dt className="text-xs text-charcoal sm:text-sm">{label}</dt>
              <dd className="font-mono text-2xl sm:text-3xl">{n}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="border-t border-graphite/20 px-6 py-2 font-mono text-[10px] text-charcoal sm:px-9">Label drawing · box photo to come</p>
    </div>
  );
}
