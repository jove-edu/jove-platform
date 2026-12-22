"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from "react";

/**
 * Fade-ins without an animation library: one shared observer marks an element `data-in` the first time it is
 * seen, and globals.css does the rest. With no script, in print, or with reduced motion, everything simply shows.
 */
let observer: IntersectionObserver | null = null;
function watch(el: Element) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        // also when it was jumped past (a link further down the page), so nothing is left blank above
        if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
        e.target.setAttribute("data-in", "");
        observer?.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -50px 0px" },
  );
  observer.observe(el);
  return () => observer?.unobserve(el);
}

type RevealProps = { children: ReactNode; delay?: number; y?: number; as?: "div" | "li" | "section" | "span" } & ComponentPropsWithoutRef<"div">;

/** Fade/slide-in on scroll. Use for section content; stagger with `delay` (seconds). */
export function Reveal({ children, delay = 0, y = 28, className = "", as = "div", style, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => (ref.current ? watch(ref.current) : undefined), []);
  const Comp = as as "div";
  return (
    <Comp ref={ref as React.Ref<HTMLDivElement>} className={`reveal ${className}`} style={{ "--reveal-delay": `${delay}s`, "--reveal-y": `${y}px`, ...style } as CSSProperties} {...rest}>
      {children}
    </Comp>
  );
}

/**
 * Line-by-line headline reveal (each line slides up from a mask).
 * The observer sits on the wrapper: the lines start fully clipped below their masks, so watching them would never fire.
 */
export function RevealLines({ lines, className = "", lineClassName = "", delay = 0 }: { lines: ReactNode[]; className?: string; lineClassName?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => (ref.current ? watch(ref.current) : undefined), []);
  return (
    <span ref={ref} className={`reveal-lines block ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <span className={`reveal-line block ${lineClassName}`} style={{ "--reveal-delay": `${delay + i * 0.09}s` } as CSSProperties}>
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
