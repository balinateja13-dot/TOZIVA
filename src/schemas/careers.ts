import { z } from "zod";

export const careersSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Enter a valid email address."),
  area: z.enum(["Strategy & advisory", "Venture building", "Technology & operations", "Other"], {
    error: "Select an area of interest.",
  }),
  message: z.string().trim().min(20, "Add at least 20 characters about your experience or interests.").max(3000, "Keep your note under 3,000 characters."),
  consent: z.boolean().refine(value => value, "Consent is required before we can respond."),
  fax: z.string().max(0).optional().default(""),
});

export type CareersFormInput = z.input<typeof careersSchema>;
export type CareersFormValues = z.output<typeof careersSchema>;
