import { Bell, Camera, Cpu, Fan, Lightbulb, Magnet, Mic, Radar, Thermometer, Wrench, type LucideIcon } from "lucide-react";
import type { ImageKind } from "@/lib/kits";
import { cn } from "@/lib/utils";

export const AI_CAPTION = "AI concept render · not a product photo";

/** The first part that says something about the build picks its symbol. */
const SYMBOLS: [RegExp, LucideIcon][] = [
  [/camera|cam\b|webcam/i, Camera],
  [/mic/i, Mic],
  [/ultrasonic|\bIR\b|PIR/i, Radar],
  [/DHT|temperature|gas|soil|rain/i, Thermometer],
  [/motor|propeller|fan|servo|pump/i, Fan],
  [/magnet|reed/i, Magnet],
  [/buzzer|bell/i, Bell],
  [/LED|light|LDR|dark/i, Lightbulb],
  [/ESP32|Uno|board/i, Cpu],
];

/** A drawing-sheet tile for a project whose picture is not published yet. */
function Drawing({ id, parts }: { id: string; parts: string[] }) {
  const Icon = SYMBOLS.find(([re]) => parts.some((p) => re.test(p)))?.[1] ?? Wrench;
  return (
    <div aria-hidden className="bp-grid-fine absolute inset-0 grid place-items-center bg-paper-50">
      <span className="absolute inset-3 border border-dashed border-graphite/20" />
      <span className="grid size-[38%] max-h-40 max-w-40 place-items-center rounded-full border border-graphite/25 text-[var(--accent)]">
        <Icon className="size-1/2" strokeWidth={1.1} />
      </span>
      <span className="absolute bottom-5 right-5 font-mono text-xs text-charcoal">{id}</span>
    </div>
  );
}

/** A 4:3 project picture with its caption. An AI render can never appear without the caption. */
export function ProjectPicture({
  image,
  id,
  parts,
  sizes,
  priority,
  className,
}: {
  image: { src: string; kind: ImageKind; alt: string } | null;
  id: string;
  parts: string[];
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const set = (ext: string) => [480, 768, 960].map((w) => `${image?.src}-${w}.${ext} ${w}w`).join(", ");
  return (
    <figure className={cn("overflow-hidden", className)}>
      <div className="relative aspect-[4/3] overflow-hidden bg-paper-200">
        {image ? (
          <picture>
            <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
            <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
            {/* the sizes are made at export time, so next/image (and its Vercel quota) is not needed */}
            <img src={`${image.src}.jpg`} alt={image.alt} width={960} height={720} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" className="size-full object-cover" />
          </picture>
        ) : (
          <Drawing id={id} parts={parts} />
        )}
      </div>
      {image?.kind === "ai-render" && <figcaption className="border-t border-graphite/15 bg-paper-50 px-3 py-1.5 font-mono text-[10px] leading-4 text-charcoal">{AI_CAPTION}</figcaption>}
      {!image && <figcaption className="border-t border-graphite/15 bg-paper-50 px-3 py-1.5 font-mono text-[10px] leading-4 text-charcoal">Drawing · picture to come</figcaption>}
    </figure>
  );
}
