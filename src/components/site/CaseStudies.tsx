import { useState } from "react";
import { Download, Trophy } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { caseStudies, type CaseStudy } from "@/lib/site-content";

import { LeadForm } from "./LeadForm";
import { Section } from "./Section";
import { TiltCard } from "./TiltCard";

export function CaseStudies() {
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  return (
    <Section
      id="work"
      flip
      eyebrow="Case studies"
      title={
        <>
          Work your clients would <span className="text-gradient">approve first time.</span>
        </>
      }
      intro="Four selected projects across lending, real estate, matrimony and financial services. Download any case study as a PDF."
    >
      <div className="mt-14 grid gap-10">
        {caseStudies.map((study, index) => (
          <article key={study.slug} data-reveal>
            <TiltCard>
              <div className="grid lg:grid-cols-2">
                <div className={index % 2 === 1 ? "relative overflow-hidden lg:order-2" : "relative overflow-hidden"}>
                  <img
                    src={study.image}
                    alt={`${study.name} website home page`}
                    width={1350}
                    height={605}
                    loading="lazy"
                    data-parallax="7"
                    className="size-full min-h-64 scale-115 object-cover object-top"
                  />
                  <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-sm font-semibold text-gold-foreground shadow-gold">
                    <Trophy className="size-4" /> {study.headline}
                  </span>
                </div>
                <div className="flex flex-col p-7 sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    {study.sector}
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold">{study.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{study.scope}</p>
                  <ul className="mt-6 grid gap-3">
                    {study.did.map((line) => (
                      <li key={line} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-muted-foreground">
                        <span className="mt-2.5 size-1.5 rounded-full bg-primary" />
                        {line}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {study.outcome.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border bg-background/50 px-3 py-1 text-sm font-medium"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-4 lg:mt-auto lg:pt-8">
                    <button
                      type="button"
                      onClick={() => setSelected(study)}
                      aria-label={`Download the ${study.name} case study`}
                      className="group inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
                    >
                      <Download className="size-4 transition-transform group-hover:translate-y-0.5" />
                      Download case study
                    </button>
                    <span className="text-sm text-muted-foreground">{study.url}</span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </article>
        ))}
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="glass max-h-[90svh] overflow-y-auto rounded-3xl border-border sm:max-w-lg">
          {selected ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl">
                  {selected.name} case study
                </DialogTitle>
                <DialogDescription>
                  Tell us where to reach you and the PDF is yours straight away.
                </DialogDescription>
              </DialogHeader>
              <LeadForm
                key={selected.slug}
                source="case-study"
                idPrefix={`cs-${selected.slug}`}
                caseStudy={{ slug: selected.slug, name: selected.name, pdf: selected.pdf }}
              />
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
