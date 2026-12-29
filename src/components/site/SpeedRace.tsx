import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, X } from "lucide-react";

import cheetah from "@/assets/cheetah-sprint.jpg.asset.json";
import tortoise from "@/assets/tortoise-slow.jpg.asset.json";

import { Section } from "./Section";
import { TiltCard } from "./TiltCard";

const slow = [
  "Every new brief waits for a free pair of hands",
  "Hiring and training before you can say yes",
  "Scope drifts, timelines slip, margin shrinks",
  "You are stuck in delivery instead of selling",
];
const fast = [
  "Say yes to the brief, we scope it in writing",
  "Design, development and testing built in milestones",
  "A fixed-scope proposal, so you know your margin before you quote",
  "You lead the client, we stay in the background",
];

export function SpeedRace() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(track);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const trigger = { trigger: track.current, start: "top 85%", end: "bottom 35%", scrub: 0.8 };
      gsap.fromTo("[data-runner='fast']", { left: "0%" }, { left: "100%", ease: "power2.in", scrollTrigger: trigger });
      gsap.fromTo("[data-trail='fast']", { scaleX: 0 }, { scaleX: 1, ease: "power2.in", scrollTrigger: trigger });
      gsap.fromTo("[data-runner='slow']", { left: "0%" }, { left: "16%", ease: "none", scrollTrigger: trigger });
      gsap.fromTo("[data-trail='slow']", { scaleX: 0 }, { scaleX: 0.16, ease: "none", scrollTrigger: trigger });
    });
    return () => mm.revert();
  }, []);

  return (
    <Section
      id="speed"
      eyebrow="Cheetah, not tortoise"
      title={
        <>
          Same brief. Two ways to run it. <span className="text-gradient">Pick the fast lane.</span>
        </>
      }
      intro="An agency carrying all the delivery on its own back moves like a tortoise. With an execution partner behind you, client work moves like a cheetah."
    >
      <div ref={track} data-reveal className="glass mt-14 rounded-3xl p-6 sm:p-10">
        {(
          [
            { key: "fast", label: "With Digital Builder", image: cheetah.url, flip: true },
            { key: "slow", label: "Doing it all in-house", image: tortoise.url, flip: false },
          ] as const
        ).map((lane) => (
          <div key={lane.key} className="py-5">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {lane.label}
            </p>
            <div className="relative mr-14 h-3 rounded-full bg-muted sm:mr-20">
              <div
                data-trail={lane.key}
                className={
                  lane.key === "fast"
                    ? "bg-speed absolute inset-0 origin-left rounded-full shadow-glow"
                    : "absolute inset-0 origin-left scale-x-[0.16] rounded-full bg-muted-foreground/50"
                }
              />
              <div
                data-runner={lane.key}
                style={{ left: lane.key === "fast" ? "100%" : "16%" }}
                className={
                  lane.key === "fast"
                    ? "absolute top-1/2 size-14 -translate-y-1/2 overflow-hidden rounded-full border-2 border-gold shadow-gold sm:size-20"
                    : "absolute top-1/2 size-14 -translate-y-1/2 overflow-hidden rounded-full border-2 border-muted-foreground/60 sm:size-20"
                }
              >
                <img
                  src={lane.image}
                  alt=""
                  loading="lazy"
                  className={lane.flip ? "size-full -scale-x-100 object-cover" : "size-full object-cover object-right"}
                />
              </div>
            </div>
          </div>
        ))}
        <div className="mt-2 flex justify-between text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          <span>Brief received</span>
          <span className="text-gold">Client approved</span>
        </div>
      </div>

      <div data-stagger className="mt-10 grid gap-6 lg:grid-cols-2">
        <TiltCard>
          <div className="relative h-56 overflow-hidden">
            <img
              src={tortoise.url}
              alt="A tortoise carrying a tall stack of paperwork on its shell"
              loading="lazy"
              data-parallax="8"
              className="size-full scale-110 object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-card to-transparent" />
          </div>
          <div className="p-7">
            <h3 className="text-2xl font-semibold text-muted-foreground">The tortoise agency</h3>
            <ul className="mt-5 grid gap-3">
              {slow.map((item) => (
                <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-muted-foreground">
                  <X className="mt-1 size-4 shrink-0 text-destructive" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </TiltCard>
        <TiltCard className="shadow-glow">
          <div className="relative h-56 overflow-hidden">
            <img
              src={cheetah.url}
              alt="A cheetah in full sprint leaving trails of light behind it"
              loading="lazy"
              data-parallax="8"
              className="size-full scale-110 object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-card to-transparent" />
          </div>
          <div className="p-7">
            <h3 className="text-gradient text-2xl font-semibold">The cheetah agency</h3>
            <ul className="mt-5 grid gap-3">
              {fast.map((item) => (
                <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </TiltCard>
      </div>
    </Section>
  );
}
