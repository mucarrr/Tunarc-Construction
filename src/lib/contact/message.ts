export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  message: string;
  locale?: string;
};

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function buildContactEmail(enquiry: Enquiry): {
  subject: string;
  text: string;
  html: string;
} {
  const locale = enquiry.locale?.trim() || "—";
  const rows = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone],
    ["Locale", locale],
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:4px 12px 4px 0;vertical-align:top;color:#555">${escapeHtml(label)}</td><td style="padding:4px 0;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  return {
    subject: `TUNARC enquiry — ${enquiry.name}`,
    text: [
      "New contact form message",
      "",
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Phone: ${enquiry.phone}`,
      `Locale: ${locale}`,
      "",
      enquiry.message,
    ].join("\n"),
    html: `
      <p>New contact form message:</p>
      <table>${rows}</table>
      <p style="margin-top:16px;white-space:pre-wrap">${escapeHtml(enquiry.message)}</p>
    `,
  };
}
