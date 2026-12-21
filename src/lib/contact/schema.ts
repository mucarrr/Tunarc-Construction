import { z } from "zod";

export const contactFieldNames = [
  "name",
  "email",
  "phone",
  "message",
  "consent",
] as const;

export type ContactField = (typeof contactFieldNames)[number];

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(6).max(40),
  message: z.string().trim().min(10).max(2000),
  consent: z.enum(["on", "true", "1"]),
  company: z.string().optional(),
  locale: z.string().optional(),
});

function fieldString(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

export function readContactForm(formData: FormData) {
  return {
    name: fieldString(formData.get("name")),
    email: fieldString(formData.get("email")),
    phone: fieldString(formData.get("phone")),
    message: fieldString(formData.get("message")),
    consent: fieldString(formData.get("consent")) || undefined,
    company: fieldString(formData.get("company")),
    locale: fieldString(formData.get("locale")) || undefined,
  };
}

export function contactValidationFields(
  issues: { path: PropertyKey[] }[],
): ContactField[] {
  const allowed = new Set<string>(contactFieldNames);

  return [
    ...new Set(
      issues
        .map((issue) => String(issue.path[0] ?? ""))
        .filter((field): field is ContactField => allowed.has(field)),
    ),
  ];
}
