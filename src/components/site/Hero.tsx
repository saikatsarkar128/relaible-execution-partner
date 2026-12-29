import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, FileDown, ShieldCheck } from "lucide-react";

import heroVideo from "@/assets/hero-loop.mp4.asset.json";
import heroPoster from "@/assets/hero-poster.jpg.asset.json";

const headline = ["Your", "agency", "sells.", "We", "build,"];
const stats = [
  { value: 15, suffix: "+", label: "projects completed" },
  { value: 4, suffix: "", label: "countries served" },
  { value: 7, suffix: "", label: "industries delivered" },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .from("[data-hero-video]", { scale: 1.35, duration: 2.4, ease: "power2.out" }, 0)
        .from("[data-hero-eyebrow]", { opacity: 0, y: 24, duration: 0.7 }, 0.2)
        .from(
          "[data-hero-word]",
          { yPercent: 120, rotateX: -85, opacity: 0, transformOrigin: "50% 100%", duration: 1.1, stagger: 0.08 },
          0.3,
        )
        .from("[data-hero-fade]", { opacity: 0, y: 34, duration: 0.9, stagger: 0.12 }, 0.9)
        .from(
          "[data-hero-chip]",
          { opacity: 0, z: -300, rotateY: 50, transformPerspective: 900, duration: 1.1, stagger: 0.14 },
          1.1,
        );

      // Scrolling away tips the hero back into space while the video keeps drifting.
      gsap.to("[data-hero-video]", {
        yPercent: 18,
        scale: 1.15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-content]", {
        yPercent: -14,
        rotateX: 14,
        opacity: 0.2,
        transformPerspective: 1000,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-streak]", {
        xPercent: 260,
        duration: 1.6,
        ease: "power2.in",
        repeat: -1,
        repeatDelay: 1.4,
        stagger: 0.5,
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="top" className="relative flex min-h-svh items-center overflow-hidden pb-16 pt-32">
      <div aria-hidden="true" className="absolute inset-0">
        <video
          data-hero-video
          className="size-full object-cover"
          src={heroVideo.url}
          poster={heroPoster.url}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/75 to-background/10" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-background to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-background/80 to-transparent" />
        {[18, 46, 72].map((top) => (
          <span
            key={top}
            data-hero-streak
            style={{ top: `${top}%` }}
            className="bg-speed absolute -left-1/2 h-px w-1/2 opacity-70"
          />
        ))}
      </div>

      <div data-hero-content className="relative mx-auto w-full max-w-6xl px-6">
        <p
          data-hero-eyebrow
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur-md"
        >
          <span className="size-1.5 rounded-full bg-gold" />
          White-label partner for agencies and consultants
        </p>

        <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
          <span className="sr-only">Your agency sells. We build, at cheetah speed.</span>
          <span aria-hidden="true" className="flex flex-wrap gap-x-[0.28em] [perspective:900px]">
            {headline.map((word) => (
              <span key={word} className="overflow-hidden pb-[0.12em]">
                <span data-hero-word className="inline-block">
                  {word}
                </span>
              </span>
            ))}
            <span className="overflow-hidden pb-[0.12em]">
              <span data-hero-word className="text-gradient inline-block">
                at cheetah speed.
              </span>
            </span>
          </span>
        </h1>

        <p data-hero-fade className="mt-7 max-w-xl text-lg text-muted-foreground sm:text-xl">
          Digital Builder is the quiet digital and technology execution partner behind your client
          relationships. Take on more work and keep the margin, without adding to your payroll.
        </p>

        <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#pilot"
            className="group inline-flex h-14 items-center gap-2 rounded-full bg-brand px-8 text-base font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-1"
          >
            Request a low-risk pilot
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#work"
            className="inline-flex h-14 items-center gap-2 rounded-full border border-border bg-card/50 px-7 text-base font-semibold backdrop-blur-md transition-colors hover:border-primary hover:text-primary"
          >
            <FileDown className="size-4" /> Download case studies
          </a>
        </div>

        <p data-hero-fade className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <ShieldCheck className="size-4 text-primary" />
          NDA and white-label agreement before work begins. Your clients stay yours.
        </p>

        <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-3 sm:gap-5">
          {stats.map((stat) => (
            <div key={stat.label} data-hero-chip className="glass rounded-2xl px-4 py-4 sm:px-6">
              <dd className="font-display text-3xl font-semibold text-primary sm:text-4xl">
                <span data-count={stat.value}>{stat.value}</span>
                {stat.suffix}
              </dd>
              <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
