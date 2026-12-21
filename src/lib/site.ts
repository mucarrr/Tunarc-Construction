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
    line1: {
      el: "Ελευθερίου Βενιζέλου 99",
      en: "Eleftheriou Venizelou 99",
    },
    postalCode: "17123",
    city: {
      el: "Νέα Σμύρνη",
      en: "Nea Smyrni",
    },
    country: {
      el: "Ελλάδα",
      en: "Greece",
    },
  },
} as const;

export function formatSiteAddress(locale: Locale): string {
  const { line1, postalCode, city, country } = site.address;
  return `${line1[locale]}\n${postalCode} ${city[locale]}\n${country[locale]}`;
}

export function siteAddressMapsUrl(): string {
  const query = [
    site.address.line1.el,
    site.address.postalCode,
    site.address.city.el,
    site.address.country.el,
  ].join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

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
