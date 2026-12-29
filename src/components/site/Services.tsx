import { BarChart3, Cpu, LifeBuoy, MonitorSmartphone, Palette, TrendingUp } from "lucide-react";

import { Section } from "./Section";
import { TiltCard } from "./TiltCard";

const services = [
  { icon: MonitorSmartphone, title: "Digital experiences", text: "Business websites, landing pages, UI/UX design and implementation, platform improvements, e-commerce." },
  { icon: Cpu, title: "Technology and business systems", text: "Custom application development, CRM solutions and customisation, workflow automation, integrations." },
  { icon: BarChart3, title: "Marketing technology", text: "Analytics, GTM and conversion tracking, marketing technology implementation." },
  { icon: TrendingUp, title: "Growth execution", text: "SEO, Google, Meta and LinkedIn advertising, social media, Google Business Profile." },
  { icon: Palette, title: "Creative", text: "Graphic design and video editing." },
  { icon: LifeBuoy, title: "Ongoing support", text: "Maintenance, troubleshooting, development support and monthly execution hours." },
];

const model = [
  { area: "Client relationship and commercial terms", you: "Lead", us: "Stay in the background" },
  { area: "Requirements and scope", you: "Share and approve", us: "Document and estimate" },
  { area: "Design, development and testing", you: "Review", us: "Deliver" },
  { area: "Launch and support", you: "Approve", us: "Execute and maintain" },
];

const industries = [
  "Lending", "Real estate", "Food manufacturing", "Matrimony", "Education", "Financial services", "Local business",
];

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="What you can sell tomorrow"
      title={
        <>
          From a single landing page to a <span className="text-gradient">platform with a mobile app.</span>
        </>
      }
      intro="Six areas of delivery you can offer under your own brand, plus the monthly support that keeps it all working."
    >
      <div data-stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ icon: Icon, title, text }, index) => (
          <TiltCard key={title}>
            <div className="p-7">
              <div className="flex items-center justify-between">
                <Icon className="size-8 text-primary" />
                <span className="font-display text-sm font-semibold text-muted-foreground">0{index + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </TiltCard>
        ))}
      </div>

      <div aria-hidden="true" className="mt-16 overflow-hidden py-2">
        <div data-slide="-35" className="flex w-max gap-4">
          {[...industries, ...industries, ...industries].map((name, index) => (
            <span
              key={`${name}-${index}`}
              className="rounded-full border border-border bg-card/50 px-6 py-3 font-display text-lg font-medium whitespace-nowrap text-muted-foreground"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only">Industries delivered: {industries.join(", ")}.</p>

      <div data-reveal className="glass mt-16 overflow-hidden rounded-3xl">
        <div className="border-b border-border p-7 sm:p-9">
          <h3 className="text-2xl font-semibold sm:text-3xl">The white-label model</h3>
          <p className="mt-2 text-muted-foreground">
            Your organisation is the face. Digital Builder is the engine room.
          </p>
        </div>
        <div className="hidden grid-cols-[1.4fr_1fr_1fr] gap-4 px-9 pt-6 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:grid">
          <span>Responsibility</span>
          <span className="text-gold">You</span>
          <span className="text-primary">Digital Builder</span>
        </div>
        <ul className="p-4 sm:p-5">
          {model.map((row) => (
            <li
              key={row.area}
              className="grid gap-2 rounded-2xl px-4 py-4 transition-colors hover:bg-accent/40 sm:grid-cols-[1.4fr_1fr_1fr] sm:gap-4"
            >
              <span className="font-semibold">{row.area}</span>
              <span className="text-gold">
                <span className="text-muted-foreground sm:hidden">You: </span>
                {row.you}
              </span>
              <span className="text-primary">
                <span className="text-muted-foreground sm:hidden">Digital Builder: </span>
                {row.us}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
