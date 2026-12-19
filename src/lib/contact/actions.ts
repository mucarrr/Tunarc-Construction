"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { isRateLimited } from "@/lib/contact/rate-limit";
import { sendContactEmail } from "@/lib/contact/send";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(6).max(40),
  message: z.string().trim().min(10).max(2000),
  consent: z.enum(["on", "true", "1"]),
  company: z.string().optional(),
  locale: z.string().optional(),
});

export type ContactState = {
  ok: boolean;
  error?: boolean;
  fields?: string[];
};

function fieldString(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const parsed = schema.safeParse({
    name: fieldString(formData.get("name")),
    email: fieldString(formData.get("email")),
    phone: fieldString(formData.get("phone")),
    message: fieldString(formData.get("message")),
    consent: fieldString(formData.get("consent")) || undefined,
    company: fieldString(formData.get("company")),
    locale: fieldString(formData.get("locale")) || undefined,
  });

  if (!parsed.success) {
    const fields = [
      ...new Set(
        parsed.error.issues.map((issue) => String(issue.path[0] ?? "form")),
      ),
    ];
    console.error("contact.validation_failed", { fields });
    return { ok: false, error: true, fields };
  }

  if (parsed.data.company) {
    return { ok: true };
  }

  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(`contact:${ip}`)) {
    return { ok: false, error: true };
  }

  const sent = await sendContactEmail({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    message: parsed.data.message,
    locale: parsed.data.locale,
  });

  if (!sent) {
    return { ok: false, error: true };
  }

  return { ok: true };
}
