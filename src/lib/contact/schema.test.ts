import assert from "node:assert/strict";
import test from "node:test";
import {
  contactSchema,
  contactValidationFields,
  readContactForm,
} from "./schema.ts";

function form(values: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) {
    data.set(key, value);
  }
  return data;
}

const valid = {
  name: "Ada",
  email: "ada@example.com",
  phone: "+306940000000",
  message: "Need a quote for a villa.",
  consent: "on",
};

test("contactSchema accepts a complete enquiry", () => {
  const parsed = contactSchema.safeParse(readContactForm(form(valid)));
  assert.equal(parsed.success, true);
});

test("contactSchema flags a short message and missing consent", () => {
  const parsed = contactSchema.safeParse(
    readContactForm(
      form({
        ...valid,
        message: "short",
        consent: "",
      }),
    ),
  );

  assert.equal(parsed.success, false);
  if (parsed.success) return;

  assert.deepEqual(contactValidationFields(parsed.error.issues), [
    "message",
    "consent",
  ]);
});
