import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { leadSchema } from "./lead-schema";

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((input) => leadSchema.parse(input))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("leads").insert({
      id,
      name: data.name,
      email: data.email,
      company: data.company,
      message: data.message,
      source: data.source,
      case_study: data.caseStudy ?? null,
    });
    if (error) {
      console.error("lead insert failed", error.message);
      return { ok: false as const };
    }
    if (data.trap) return { ok: true as const }; // a bot or a check: stored, not emailed

    const subject =
      data.source === "case-study" ? "New case study download" : "New pilot project enquiry";
    const text = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Agency / company: ${data.company || "-"}`,
      data.caseStudy ? `Case study: ${data.caseStudy}` : null,
      "",
      data.message || "(no message)",
    ]
      .filter((line) => line !== null)
      .join("\n");
    const apiKey = process.env["LOVABLE_API_KEY"];
    // Emails the project's owner on every run, in the preview too.
    const result = await notifyOwner(
      { subject, text, replyTo: data.email },
      { ...(apiKey ? { apiKey } : {}), idempotencyKey: `lead-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
