import { routing, type Locale } from "@/i18n/routing";

export const site = {
  name: "TUNARC",
  legalName: "TUNARC Development",
  domain: "tunarcdevelopment.com",
  url: "https://tunarcdevelopment.com",
  email: "info@tunarcdevelopment.com",
  /** Placeholder until European NAP is confirmed */
  phone: "",
  /** Digits only, country code included — used by the WhatsApp FAB */
  whatsapp: "306948876664",
  address: {
    line1: "",
    city: "",
    country: "",
  },
} as const;

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;

  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return site.url;
}

export function localizedPath(locale: Locale, path = ""): string {
  const clean = path === "/" ? "" : path.replace(/\/$/, "");
  return `/${locale}${clean}`;
}

export function absoluteUrl(locale: Locale, path = ""): string {
  return `${getSiteUrl()}${localizedPath(locale, path)}`;
}

export function languageAlternates(path = ""): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    languages[locale] = absoluteUrl(locale, path);
  }
  languages["x-default"] = absoluteUrl(routing.defaultLocale, path);
  return languages;
}
