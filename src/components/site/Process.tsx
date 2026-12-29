import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Section } from "./Section";

const stages = [
  { title: "Discovery", text: "We map goals, current tools and the smallest scope that solves the problem.", get: "Written scope" },
  { title: "Proposal", text: "We define deliverables, milestones, timeline and exclusions.", get: "Fixed-scope proposal" },
  { title: "Delivery", text: "We build in milestones and share progress for review.", get: "Review links and updates" },
  { title: "Handover", text: "We test, launch and transfer what was agreed.", get: "Live product and access details" },
  { title: "Support", text: "We maintain and improve on a monthly basis if required.", get: "Ongoing execution" },
];

export function Process() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(list);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        "[data-progress]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: list.current, start: "top 70%", end: "bottom 60%", scrub: 0.5 },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-stage]").forEach((stage, index) => {
        gsap.from(stage, {
          opacity: 0,
          x: index % 2 === 0 ? -90 : 90,
          rotateY: index % 2 === 0 ? 35 : -35,
          transformPerspective: 1000,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: stage, start: "top 85%" },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <Section
      id="process"
      eyebrow="How we work together"
      title={
        <>
          Five stages. <span className="text-gradient">Something in your hands at every one.</span>
        </>
      }
    >
      <ol ref={list} className="relative mt-16 grid gap-8">
        <div aria-hidden="true" className="absolute bottom-0 left-6 top-0 w-px bg-border md:left-1/2">
          <div data-progress className="size-full origin-top bg-brand shadow-glow" />
        </div>
        {stages.map((stage, index) => (
          <li key={stage.title} className="relative grid md:grid-cols-2 md:gap-16">
            <span
              aria-hidden="true"
              className="absolute left-6 top-7 flex size-10 -translate-x-1/2 items-center justify-center rounded-full bg-gold font-display text-sm font-bold text-gold-foreground shadow-gold md:left-1/2"
            >
              {index + 1}
            </span>
            <div
              data-stage
              className={
                index % 2 === 0
                  ? "glass ml-14 rounded-3xl p-7 md:ml-0"
                  : "glass ml-14 rounded-3xl p-7 md:col-start-2 md:ml-0"
              }
            >
              <h3 className="text-2xl font-semibold">{stage.title}</h3>
              <p className="mt-2 text-muted-foreground">{stage.text}</p>
              <p className="mt-5 inline-flex rounded-full border border-border bg-background/50 px-4 py-1.5 text-sm">
                <span className="text-muted-foreground">You receive:&nbsp;</span>
                <span className="font-semibold text-primary">{stage.get}</span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
