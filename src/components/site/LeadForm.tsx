import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CheckCircle2, Download, Loader2 } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { leadSchema } from "@/lib/lead-schema";
import { submitLead } from "@/lib/leads.functions";

type Props = {
  source: "pilot" | "case-study";
  /** Slug and file of the case study this form unlocks. */
  caseStudy?: { slug: string; name: string; pdf: string };
  idPrefix: string;
};

const fieldClass =
  "h-12 rounded-xl border-input bg-background/60 text-base placeholder:text-muted-foreground/70 focus-visible:ring-2";

export function LeadForm({ source, caseStudy, idPrefix }: Props) {
  const send = useServerFn(submitLead);
  const [error, setError] = useState<string | null>(null);
  const mutation = useMutation({ mutationFn: send });
  const done = mutation.data?.ok === true;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    const parsed = leadSchema.safeParse({
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      company: String(form.get("company") ?? ""),
      message: String(form.get("message") ?? ""),
      source,
      ...(caseStudy ? { caseStudy: caseStudy.slug } : {}),
      trap: String(form.get("website") ?? ""),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
      return;
    }
    setError(null);
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (result) => {
          if (!result.ok) setError("We could not save your details. Please try again.");
        },
        onError: () => setError("We could not save your details. Please try again."),
      },
    );
  };

  if (done) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-4">
        <CheckCircle2 className="size-10 text-primary" />
        <h3 className="text-2xl font-semibold">
          {caseStudy ? "Your case study is ready" : "Thank you, your request is in"}
        </h3>
        <p className="text-muted-foreground">
          {caseStudy
            ? `Download the ${caseStudy.name} case study below.`
            : "We have your details and will reply by email."}
        </p>
        {caseStudy ? (
          <a
            href={caseStudy.pdf}
            download
            className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
          >
            <Download className="size-4" /> Download PDF
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor={`${idPrefix}-name`}>Your name</Label>
          <Input id={`${idPrefix}-name`} name="name" autoComplete="name" required maxLength={100} className={fieldClass} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${idPrefix}-email`}>Work email</Label>
          <Input id={`${idPrefix}-email`} name="email" type="email" autoComplete="email" required maxLength={255} className={fieldClass} />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${idPrefix}-company`}>Agency or company</Label>
        <Input id={`${idPrefix}-company`} name="company" autoComplete="organization" maxLength={150} className={fieldClass} />
      </div>
      {source === "pilot" ? (
        <div className="grid gap-2">
          <Label htmlFor={`${idPrefix}-message`}>One requirement or possible pilot project</Label>
          <Textarea
            id={`${idPrefix}-message`}
            name="message"
            rows={4}
            maxLength={2000}
            placeholder="A client website, a platform, tracking set-up, monthly execution..."
            className="rounded-xl border-input bg-background/60 text-base placeholder:text-muted-foreground/70 focus-visible:ring-2"
          />
        </div>
      ) : null}
      {/* Left empty by people; hidden from sight and from assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {error ? (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={mutation.isPending}
        className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-70"
      >
        {mutation.isPending ? <Loader2 className="size-4 animate-spin" /> : null}
        {caseStudy ? "Get the case study" : "Request a pilot"}
        {mutation.isPending ? null : (
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        )}
      </button>
    </form>
  );
}
