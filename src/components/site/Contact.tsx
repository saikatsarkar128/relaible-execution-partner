import { Linkedin, Mail, MapPin, MessageCircle, Zap } from "lucide-react";

import { contact } from "@/lib/site-content";

import { LeadForm } from "./LeadForm";
import { Section } from "./Section";

const steps = [
  "Share one requirement or a possible pilot project.",
  "Receive a written scope and a fixed-scope proposal.",
  "Judge our quality, communication and timing before you commit to more.",
];

export function Contact() {
  return (
    <Section
      id="pilot"
      flip
      eyebrow="A low-risk way to start"
      title={
        <>
          Start with one small pilot. <span className="text-gradient">Then pick up speed.</span>
        </>
      }
      intro="One clearly scoped project is all it takes to see how we work. Tell us about it and we will reply by email."
    >
      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div data-reveal className="flex flex-col gap-8">
          <ol className="grid gap-4">
            {steps.map((step, index) => (
              <li key={step} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                <span className="flex size-9 items-center justify-center rounded-full border border-border bg-card font-display text-sm font-semibold text-gold">
                  {index + 1}
                </span>
                <span className="pt-1.5 text-lg">{step}</span>
              </li>
            ))}
          </ol>

          <div className="glass rounded-3xl p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Your point of contact
            </p>
            <p className="mt-3 font-display text-2xl font-semibold">{contact.founder}</p>
            <p className="text-muted-foreground">{contact.role}</p>
            <ul className="mt-6 grid gap-3 text-sm">
              <li>
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 transition-colors hover:text-primary">
                  <Mail className="size-4 text-primary" /> {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 transition-colors hover:text-primary">
                  <MessageCircle className="size-4 text-primary" /> WhatsApp {contact.phone}
                </a>
              </li>
              <li>
                <a href={contact.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 transition-colors hover:text-primary">
                  <Linkedin className="size-4 text-primary" /> LinkedIn
                </a>
              </li>
              <li className="inline-flex items-center gap-3 text-muted-foreground">
                <MapPin className="size-4 text-primary" /> {contact.location}
              </li>
            </ul>
          </div>
        </div>

        <div data-reveal className="glass rounded-3xl p-7 shadow-glow sm:p-10">
          <h3 className="text-2xl font-semibold">Request a pilot</h3>
          <p className="mb-7 mt-2 text-muted-foreground">
            We are ready to sign an NDA and white-label agreement before work begins.
          </p>
          <LeadForm source="pilot" idPrefix="pilot" />
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center">
        <span className="flex items-center gap-2 font-display text-base font-semibold text-foreground">
          <span className="flex size-7 items-center justify-center rounded-full bg-brand text-primary-foreground">
            <Zap className="size-3.5" fill="currentColor" />
          </span>
          Digital Builder Marketing Service
        </span>
        <span>
          © {new Date().getFullYear()} · White-label digital and technology execution · {contact.location}
        </span>
      </div>
    </footer>
  );
}
