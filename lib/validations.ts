import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .regex(/^(\+92|0)[0-9]{10}$/, "Enter a valid Pakistani phone number (e.g. 03001234567)"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  projectInterest: z.enum(["Merry Land", "Subhan Smart City", "Both"]),
  plotSize: z.string().optional(),
  message: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});
