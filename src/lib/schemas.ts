import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  organization: z.string().trim().max(150),
  subject: z.string().trim().min(1, "Please add a subject").max(200),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(5000),
});

export const careerSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  skills: z.string().trim().min(2, "Tell us your key skills").max(1000),
  area_of_interest: z.string().min(1, "Choose an area"),
  portfolio_url: z.union([
    z.literal(""),
    z.string().trim().url("Enter a full link, e.g. https://…").max(500),
  ]),
  message: z.string().trim().max(5000),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type CareerInput = z.infer<typeof careerSchema>;
