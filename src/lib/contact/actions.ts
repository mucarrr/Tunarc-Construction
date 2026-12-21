"use server";

import { headers } from "next/headers";
import { isRateLimited } from "@/lib/contact/rate-limit";
import {
  contactSchema,
  contactValidationFields,
  readContactForm,
  type ContactField,
} from "@/lib/contact/schema";
import { sendContactEmail } from "@/lib/contact/send";

export type ContactState = {
  ok: boolean;
  error?: boolean;
  fields?: ContactField[];
  rateLimited?: boolean;
};

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const parsed = contactSchema.safeParse(readContactForm(formData));

  if (!parsed.success) {
    const fields = contactValidationFields(parsed.error.issues);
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
    console.error("contact.rate_limited", { ip });
    return { ok: false, error: true, rateLimited: true };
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
