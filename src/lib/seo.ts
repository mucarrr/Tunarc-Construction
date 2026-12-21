import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { absoluteUrl, getSiteUrl, languageAlternates, site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 } as const;

export function asLocale(locale: string): Locale {
  return routing.locales.includes(locale as Locale)
    ? (locale as Locale)
    : routing.defaultLocale;
}

export function ogLocale(locale: string): string {
  return locale === "el" ? "el_GR" : "en_US";
}

export function ogImagePath(locale: string): string {
  return locale === "el" ? "/og/el.jpg?v=2" : "/og/en.jpg?v=2";
}

type PageMetaInput = {
  locale: string;
  path?: string;
  title: string;
  description: string;
  ogAlt: string;
  keywords?: string;
  absoluteTitle?: boolean;
  shareTitle?: string;
};

export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  ogAlt,
  keywords,
  absoluteTitle = false,
  shareTitle,
}: PageMetaInput): Metadata {
  const resolved = asLocale(locale);
  const url = absoluteUrl(resolved, path);
  const socialTitle = shareTitle ?? title;
  const imageUrl = `${getSiteUrl()}${ogImagePath(resolved)}`;
  const image = {
    url: imageUrl,
    ...(imageUrl.startsWith("https://") ? { secureUrl: imageUrl } : {}),
    width: ogSize.width,
    height: ogSize.height,
    alt: ogAlt,
    type: "image/jpeg",
  };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords
      ? keywords
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : undefined,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "website",
      locale: ogLocale(resolved),
      alternateLocale: [resolved === "el" ? "en_US" : "el_GR"],
      url,
      siteName: site.legalName,
      title: socialTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image.url],
    },
  };
}
