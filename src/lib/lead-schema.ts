import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.email("Please enter a valid work email").max(255),
  company: z.string().trim().max(150),
  message: z.string().trim().max(2000),
  source: z.enum(["pilot", "case-study"]),
  caseStudy: z.string().trim().max(60).optional(),
  // Hidden field a person leaves empty; filled by bots and automated checks.
  trap: z.string().max(200),
});

export type LeadInput = z.infer<typeof leadSchema>;
