import Link from "next/link";
import type { ProjectCardData } from "@/lib/kits";
import { accentVars } from "./accent";
import { ProjectPicture } from "./ProjectPicture";

export const Badge = ({ children, solid }: { children: React.ReactNode; solid?: boolean }) => (
  <span className={solid ? "rounded-[var(--radius-xs)] bg-[var(--accent-text)] px-2 py-1 font-mono text-[11px] leading-none text-white" : "rounded-[var(--radius-xs)] border border-graphite/30 px-2 py-1 font-mono text-[11px] leading-none text-charcoal"}>{children}</span>
);

export function ProjectCard({ project: p, showKit, heading: H = "h3" }: { project: ProjectCardData; showKit?: boolean; heading?: "h2" | "h3" }) {
  return (
    <article style={accentVars(p.accent)} className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-sm)] border border-graphite/25 bg-paper-50 transition-shadow duration-300 focus-within:shadow-[var(--shadow-lift)] hover:shadow-[var(--shadow-lift)]">
      <ProjectPicture image={p.image} id={p.id} parts={p.parts} sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 92vw" />
      <div className="flex flex-1 flex-col border-t-2 border-[var(--accent)] p-4">
        <p className="flex flex-wrap items-center gap-1.5">
          <Badge>{p.id}</Badge>
          <Badge>{p.type === "guided" ? "Guided" : "Challenge"}</Badge>
          {p.level && <Badge>{p.level}</Badge>}
          {p.sample && <Badge solid>Free sample</Badge>}
        </p>
        <H className="mt-3 text-base font-bold leading-snug tracking-tight text-graphite">
          <Link href={p.path} className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4">
            {p.title}
          </Link>
        </H>
        <p className="mt-1.5 text-sm leading-relaxed text-charcoal">{p.problem}</p>
        {showKit && <p className="mt-auto pt-3 text-xs font-semibold text-[var(--accent-text)]">{p.kitName}</p>}
      </div>
    </article>
  );
}
