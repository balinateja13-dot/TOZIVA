import { z } from "zod";

export const contactBudgetRanges = [
  "Under ₹10 lakh",
  "₹10–50 lakh",
  "₹50 lakh–₹1 crore",
  "Over ₹1 crore",
  "Prefer not to say",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Enter a valid email address."),
  company: z.string().trim().max(120, "Company name must be under 120 characters.").optional().default(""),
  website: z.union([z.literal(""), z.url("Enter a complete website URL.")]).optional().default(""),
  customerCategory: z.enum(
    ["Founder or startup", "Small or medium business", "Established business", "Student or aspiring entrepreneur", "Other"],
    { error: "Choose the category that best describes you." },
  ),
  serviceRequired: z.enum(
    [
      "Venture & Startup Advisory",
      "Financial Strategy",
      "Technology & AI",
      "People & Operations",
      "Growth & Venture Studio",
      "Not sure yet",
    ],
    { error: "Choose a service or select “Not sure yet”." },
  ),
  projectDescription: z.string().trim().min(20, "Add at least 20 characters about your project.").max(4000, "Keep your description under 4,000 characters."),
  budgetRange: z.enum(["", ...contactBudgetRanges]).optional().default(""),
  consent: z.boolean().refine(value => value, "Consent is required before we can respond."),
  fax: z.string().max(0, "This field must remain empty.").optional().default(""),
});

export type ContactFormInput = z.input<typeof contactSchema>;
export type ContactFormValues = z.output<typeof contactSchema>;
