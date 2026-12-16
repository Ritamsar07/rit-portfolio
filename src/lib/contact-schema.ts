import * as z from "zod";
import { serviceOptions } from "./contact-options";

/** Validated in the route handler (server). The form shows the returned field errors. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "That name is too long."),
  email: z.email("Please enter a valid email address.").max(120),
  website: z
    .string()
    .trim()
    .max(200)
    .optional()
    .or(z.literal("")),
  service: z.enum(serviceOptions.map((o) => o.value) as [string, ...string[]], {
    error: "Please choose a service.",
  }),
  message: z
    .string()
    .trim()
    .min(20, "Please tell me a little more (at least 20 characters).")
    .max(2000, "Please keep it under 2,000 characters."),
  // Spam protection: a hidden field people never fill, and the time the form was shown.
  // Accept anything here so bots get no hint; the route handler drops filled ones.
  company_url: z.string().max(500).optional(),
  started_at: z.coerce.number().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
