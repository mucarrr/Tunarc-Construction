"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

const labels: Record<Locale, string> = {
  en: "EN",
  el: "EL",
};

const names: Record<Locale, string> = {
  en: "English",
  el: "Ελληνικά",
};

export function LocaleSwitcher({
  className,
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const go = (next: Locale) => {
    if (next === locale) return;
    router.replace(`${pathname}${window.location.hash}`, { locale: next });
  };

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "flex items-center gap-2 text-[0.8rem] font-medium tracking-[0.18em]",
        className,
      )}
    >
      {routing.locales.map((code, index) => {
        const active = code === locale;

        return (
          <span key={code} className="contents">
            {index > 0 ? (
              <span
                aria-hidden
                className={inverted ? "text-on-dark/30" : "text-muted/45"}
              >
                /
              </span>
            ) : null}
            <button
              type="button"
              lang={code}
              aria-current={active ? "true" : undefined}
              aria-label={names[code]}
              onClick={() => go(code)}
              className={cn(
                "relative pb-0.5 uppercase transition-colors",
                active
                  ? inverted
                    ? "text-on-dark"
                    : "text-ink"
                  : inverted
                    ? "text-on-dark/40 hover:text-on-dark"
                    : "text-muted hover:text-ink",
                active &&
                  "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-accent",
              )}
            >
              {labels[code]}
            </button>
          </span>
        );
      })}
    </div>
  );
}
