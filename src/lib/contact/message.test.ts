import assert from "node:assert/strict";
import test from "node:test";
import { buildContactEmail, escapeHtml } from "./message.ts";

const enquiry = {
  name: "Ada <script>",
  email: "ada@example.com",
  phone: "+30 694 000 0000",
  message: "Need a quote for a villa.\nSecond line.",
  locale: "en",
};

test("escapeHtml encodes markup", () => {
  assert.equal(
    escapeHtml(`<b>"x" & y</b>`),
    "&lt;b&gt;&quot;x&quot; &amp; y&lt;/b&gt;",
  );
});

test("buildContactEmail puts form fields into subject, text and html", () => {
  const mail = buildContactEmail(enquiry);

  assert.equal(mail.subject, "TUNARC enquiry — Ada <script>");
  assert.match(mail.text, /Name: Ada <script>/);
  assert.match(mail.text, /Email: ada@example.com/);
  assert.match(mail.text, /Phone: \+30 694 000 0000/);
  assert.match(mail.text, /Locale: en/);
  assert.match(mail.text, /Need a quote for a villa\.\nSecond line\./);

  assert.match(mail.html, /Ada &lt;script&gt;/);
  assert.doesNotMatch(mail.html, /<script>/);
  assert.match(mail.html, /ada@example.com/);
  assert.match(mail.html, /Need a quote for a villa\.\nSecond line\./);
});

test("buildContactEmail falls back when locale is missing", () => {
  const mail = buildContactEmail({ ...enquiry, locale: undefined });
  assert.match(mail.text, /Locale: —/);
  assert.match(mail.html, /Locale/);
});
