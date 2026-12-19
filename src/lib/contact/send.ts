import nodemailer from "nodemailer";
import { site } from "@/lib/site";
import { buildContactEmail, type Enquiry } from "@/lib/contact/message";

function env(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

function mailConfig() {
  const user = env("SMTP_USER");
  const pass = env("SMTP_PASS")?.replaceAll(" ", "");
  const host = env("SMTP_HOST") || "smtp.gmail.com";
  const port = Number(env("SMTP_PORT") || "465");
  const secureEnv = env("SMTP_SECURE");
  const secure = secureEnv ? secureEnv === "true" : port === 465;
  const from =
    env("CONTACT_FROM") ||
    (user ? `TUNARC <${user}>` : `TUNARC <${site.email}>`);
  const to = env("CONTACT_TO") || site.email;

  return { host, port, secure, user, pass, from, to };
}

export async function sendContactEmail(enquiry: Enquiry): Promise<boolean> {
  const config = mailConfig();

  if (!config.user || !config.pass || !Number.isFinite(config.port)) {
    console.error("contact.mail_unconfigured", {
      hasUser: Boolean(config.user),
      hasPass: Boolean(config.pass),
    });
    return false;
  }

  const mail = buildContactEmail(enquiry);

  try {
    const transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: {
        user: config.user,
        pass: config.pass,
      },
    });

    await transporter.sendMail({
      from: config.from,
      to: config.to,
      replyTo: enquiry.email,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
    });

    return true;
  } catch (error) {
    console.error("contact.mail_failed", error);
    return false;
  }
}
