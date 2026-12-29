import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Page-wide scroll choreography, driven by data attributes so sections stay declarative:
 * data-reveal (3D rise), data-stagger (children fan in), data-parallax="<yPercent>",
 * data-float (idle drift), data-draw (SVG light trail drawn with scroll),
 * data-count="<number>" (count up), data-slide="<xPercent>" (sideways drift with scroll).
 * Skipped entirely for visitors who prefer reduced motion: content is visible without it.
 */
export function useScrollScenes(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(scope);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 80,
          rotateX: -28,
          transformPerspective: 1100,
          transformOrigin: "50% 100%",
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.from(group.children, {
          opacity: 0,
          y: 70,
          z: -160,
          rotateY: -32,
          transformPerspective: 1100,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: group, start: "top 82%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset["parallax"] ?? 20);
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-slide]").forEach((el) => {
        const amount = Number(el.dataset["slide"] ?? -20);
        gsap.fromTo(
          el,
          { xPercent: 0 },
          {
            xPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.4 },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el, index) => {
        gsap.to(el, {
          y: index % 2 === 0 ? -26 : 26,
          x: index % 2 === 0 ? 14 : -14,
          duration: 4 + (index % 3),
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });

      gsap.utils.toArray<SVGPathElement>("[data-draw]").forEach((path) => {
        const length = path.getTotalLength();
        gsap.fromTo(
          path,
          { strokeDasharray: length, strokeDashoffset: length },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: path.closest("section") ?? path,
              start: "top 80%",
              end: "bottom 60%",
              scrub: 0.8,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset["count"] ?? 0);
        const decimals = Number(el.dataset["decimals"] ?? 0);
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%" },
          onUpdate: () => {
            el.textContent = counter.value.toFixed(decimals);
          },
        });
      });
    });

    return () => mm.revert();
  }, [scope]);
}
