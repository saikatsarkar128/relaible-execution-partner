import { Zap } from "lucide-react";

const links = [
  { href: "#speed", label: "Speed" },
  { href: "#why", label: "Why us" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Case studies" },
  { href: "#process", label: "Process" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
      <div className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-3">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-full bg-brand text-primary-foreground">
            <Zap className="size-4" fill="currentColor" />
          </span>
          Digital <span className="text-primary">Builder</span>
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-7 text-sm font-medium text-muted-foreground lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#pilot"
          className="rounded-full bg-gold px-5 py-2 text-sm font-semibold text-gold-foreground shadow-gold transition-transform hover:-translate-y-0.5"
        >
          Request a pilot
        </a>
      </div>
    </header>
  );
}
