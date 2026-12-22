"use client";

import { useMemo, useState } from "react";
import type { ProjectCardData } from "@/lib/kits";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./ProjectCard";

const ALL = "";
type Filters = { kit: string; type: string; level: string; topic: string };
const NONE: Filters = { kit: ALL, type: ALL, level: ALL, topic: ALL };

function Choice({ legend, value, options, onChange }: { legend: string; value: string; options: [string, string][]; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="annot mb-2 text-charcoal">{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map(([v, label]) => (
          <button
            key={v}
            type="button"
            aria-pressed={value === v}
            onClick={() => onChange(v)}
            className={cn("min-h-11 rounded-[var(--radius-sm)] border px-3.5 text-sm font-medium transition-colors", value === v ? "border-graphite bg-graphite text-paper" : "border-graphite/30 bg-paper-50 text-graphite hover:border-graphite")}
          >
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Every project with its filters. All the cards are in the page before any script runs. */
export function ProjectGallery({ projects, byKit }: { projects: ProjectCardData[]; byKit?: boolean }) {
  const [f, setF] = useState<Filters>(NONE);
  const set = (key: keyof Filters) => (value: string) => {
    setF((old) => ({ ...old, [key]: value, ...(key === "kit" ? { topic: ALL } : {}) }));
    track("filter_used", { filter: key, value: value || "all" });
  };
  const kitOptions = useMemo(() => [...new Map(projects.map((p) => [p.kit, p.kitName] as [string, string]))], [projects]);
  const topics = useMemo(() => [...new Set(projects.filter((p) => !f.kit || p.kit === f.kit).map((p) => p.topic).filter((t): t is string => !!t))].sort(), [projects, f.kit]);
  const shown = projects.filter((p) => (!f.kit || p.kit === f.kit) && (!f.type || p.type === f.type) && (!f.level || p.level === f.level) && (!f.topic || p.topic === f.topic));
  const filtered = Object.values(f).some(Boolean);

  return (
    <div>
      <div className="flex flex-wrap items-end gap-x-8 gap-y-5 border-y border-graphite/20 py-5">
        {byKit && <Choice legend="Kit" value={f.kit} onChange={set("kit")} options={[[ALL, "All"], ...kitOptions]} />}
        <Choice legend="Type" value={f.type} onChange={set("type")} options={[[ALL, "All"], ["guided", "Guided"], ["challenge", "Challenge"]]} />
        <Choice legend="Level" value={f.level} onChange={set("level")} options={[[ALL, "All"], ["Starter", "Starter"], ["Core", "Core"], ["Stretch", "Stretch"]]} />
        {topics.length > 1 && (
          <label className="block min-w-0 max-w-full">
            <span className="annot mb-2 block text-charcoal">Curriculum topic</span>
            <select value={f.topic} onChange={(e) => set("topic")(e.target.value)} className="h-11 w-72 max-w-full rounded-[var(--radius-sm)] border border-graphite/30 bg-paper-50 px-3 text-sm text-graphite">
              <option value="">All topics</option>
              {topics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        )}
      </div>
      <p role="status" className="mt-5 flex min-h-11 flex-wrap items-center gap-4 text-sm text-charcoal">
        {shown.length} of {projects.length} projects
        {filtered && (
          <button type="button" onClick={() => setF(NONE)} className="min-h-11 font-semibold text-graphite underline underline-offset-4">
            Clear filters
          </button>
        )}
      </p>
      {shown.length ? (
        <ul className="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((p) => (
            <li key={p.path}>
              <ProjectCard project={p} showKit={byKit} heading="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 border border-dashed border-graphite/30 p-8 text-charcoal">No project matches these filters. Challenges have no level or topic, so try clearing one.</p>
      )}
    </div>
  );
}
