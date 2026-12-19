import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/site";

const lastModified = new Date("2026-12-19");

const pages = [
  { path: "/", changeFrequency: "monthly" as const, priority: 1 },
  { path: "/privacy", changeFrequency: "yearly" as const, priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, changeFrequency, priority }) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, path === "/" ? "" : path),
      lastModified,
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries([
          ...routing.locales.map((l) => [
            l,
            absoluteUrl(l, path === "/" ? "" : path),
          ]),
          [
            "x-default",
            absoluteUrl(routing.defaultLocale, path === "/" ? "" : path),
          ],
        ]),
      },
    })),
  );
}
