import { BadgeCheck, HandCoins, Handshake, Lock, MessageSquareWarning, UserRound } from "lucide-react";

import { Section } from "./Section";
import { TiltCard } from "./TiltCard";

const reasons = [
  {
    icon: HandCoins,
    title: "Your margin is known before you quote",
    text: "Every project starts with a fixed-scope proposal: deliverables, milestones, timeline and exclusions. You price your client with confidence.",
  },
  {
    icon: UserRound,
    title: "More billable work, no new payroll",
    text: "Design, development, marketing technology and growth execution from one focused team. Sell services you do not have to staff.",
  },
  {
    icon: Lock,
    title: "Your clients stay yours",
    text: "We never approach your clients directly and never show their work publicly without your written permission. NDA and white-label agreement first.",
  },
  {
    icon: Handshake,
    title: "One point of contact",
    text: "You deal directly with the founder, who also coordinates your project. No account-manager relay, no lost messages.",
  },
  {
    icon: MessageSquareWarning,
    title: "Honest advice that protects your name",
    text: "If a request will not serve the end user, we say so and suggest a better option, before your client ever sees it.",
  },
  {
    icon: BadgeCheck,
    title: "No surprise extras",
    text: "Changes outside the agreed scope are discussed and approved before we do them. Nothing eats your profit quietly.",
  },
];

const proof = [
  { value: 15, suffix: "+", decimals: 0, label: "projects completed" },
  { value: 5.6, suffix: "%", decimals: 1, label: "average search CTR on a client site" },
  { value: 4, suffix: "", decimals: 0, label: "countries: India, USA, UAE, Bangladesh" },
  { value: 2, suffix: " of 4", decimals: 0, label: "featured projects approved without revisions" },
];

export function WhyFit() {
  return (
    <Section
      id="why"
      flip
      eyebrow="Why we fit your agency"
      title={
        <>
          Built so the profit <span className="text-gradient">stays with you.</span>
        </>
      }
      intro="You manage the client relationship and the commercial terms. We handle the agreed technical execution, coordination and quality assurance."
    >
      <div data-stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map(({ icon: Icon, title, text }) => (
          <TiltCard key={title}>
            <div className="p-7">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand text-primary-foreground shadow-glow">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-6 text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </TiltCard>
        ))}
      </div>

      <dl data-stagger className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {proof.map((item) => (
          <div key={item.label} className="glass rounded-2xl p-6">
            <dd className="font-display text-4xl font-semibold text-gold">
              <span data-count={item.value} data-decimals={item.decimals}>
                {item.value}
              </span>
              {item.suffix}
            </dd>
            <dt className="mt-2 text-sm text-muted-foreground">{item.label}</dt>
          </div>
        ))}
      </dl>
    </Section>
  );
}
