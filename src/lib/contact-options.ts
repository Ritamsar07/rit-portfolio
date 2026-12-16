/** Contact form options, shared by the form and the schema (no Zod here, so the client bundle stays small). */
export const serviceOptions = [
  { value: "website-development", label: "Website development" },
  { value: "seo", label: "SEO / local SEO" },
  { value: "aeo", label: "AEO" },
  { value: "geo", label: "GEO" },
  { value: "not-sure", label: "Not sure yet" },
] as const;
