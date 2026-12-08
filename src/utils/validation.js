import { z } from "zod";

const name = z.string().trim().min(2, "Enter your full name").max(80);
const phone = z.string().trim().regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, "Enter a 10-digit mobile number");
const email = z.string().trim().email("Enter a valid email address");

export const enquirySchema = z.object({
  name, phone, email,
  sharing: z.string(),
  food: z.string().optional(),
  gender: z.enum(["male", "female"], { errorMap: () => ({ message: "Choose one" }) }),
  checkIn: z.string(),
  message: z.string().trim().max(1000, "Keep it under 1000 characters"),
});

export const quickEnquirySchema = z.object({
  name, phone,
  gender: z.enum(["male", "female"], { errorMap: () => ({ message: "Choose one" }) }),
  sharing: z.string(),
  food: z.string().optional(),
  message: z.string().trim().max(1000, "Keep it under 1000 characters"),
});

export const customerSchema = z.object({
  name, phone, email,
  emergencyContact: z.union([z.literal(""), phone]),
  requirements: z.string().trim().max(1000, "Keep it under 1000 characters"),
  accept: z.literal(true, { errorMap: () => ({ message: "Accept the policies to continue" }) }),
});

export const today = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};