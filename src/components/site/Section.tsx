import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Props = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  /** Which side the light trail and glow sit on, so neighbouring sections differ. */
  flip?: boolean;
  className?: string;
};

/**
 * Every section shares the hero's world: navy depth, a circuit grid floor,
 * drifting glows and a light trail that draws itself as the visitor scrolls.
 */
export function Section({ id, eyebrow, title, intro, children, flip = false, className }: Props) {
  return (
    <section id={id} className={cn("relative scroll-mt-20 overflow-hidden py-24 sm:py-32", className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0" data-parallax="6" />
        <div
          data-float
          className={cn(
            "orb top-10 size-72 bg-primary/25 sm:size-96",
            flip ? "right-[-6rem]" : "left-[-6rem]",
          )}
        />
        <div
          data-float
          className={cn(
            "orb bottom-0 size-64 bg-gold/15 sm:size-80",
            flip ? "left-[8%]" : "right-[8%]",
          )}
        />
        <svg
          viewBox="0 0 400 900"
          fill="none"
          preserveAspectRatio="none"
          className={cn(
            "absolute top-0 h-full w-[38%] opacity-70",
            flip ? "left-0 -scale-x-100" : "right-0",
          )}
        >
          <path
            data-draw
            d="M210 0 C 420 120, 20 200, 230 320 S 400 520, 180 620 S 60 800, 300 900"
            stroke="url(#trail)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="trail" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--gold)" />
              <stop offset="0.5" stopColor="var(--primary)" />
              <stop offset="1" stopColor="var(--primary-glow)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div data-reveal className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            <span className="size-1.5 rounded-full bg-gold" />
            {eyebrow}
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-[1.08] sm:text-5xl">{title}</h2>
          {intro ? <p className="mt-5 text-lg text-muted-foreground">{intro}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
