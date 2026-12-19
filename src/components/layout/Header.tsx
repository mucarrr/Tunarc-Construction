"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { cn } from "@/lib/cn";

const anchors = [
  { hash: "services", key: "services" as const },
  { hash: "approach", key: "approach" as const },
  { hash: "about", key: "about" as const },
  { hash: "contact", key: "contact" as const },
];

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overlay = isHome && !scrolled && !open;
  const hrefFor = (hash: string) => `/${locale}#${hash}`;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        overlay
          ? "bg-transparent"
          : open
            ? "bg-bg"
            : "bg-bg/90 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 md:px-8 md:py-2.5">
        <Link
          href="/"
          className="relative block h-15 w-[7.05rem] shrink-0 md:h-22 md:w-[10.35rem]"
        >
          <Image
            src={overlay ? "/brand/logo-dark.svg" : "/brand/logo-light.svg"}
            alt="TUNARC"
            fill
            loading="eager"
            className="object-contain object-left"
          />
        </Link>

        <nav className="hidden items-center gap-8 xl:flex" aria-label="Primary">
          {anchors.map((link) => (
            <a
              key={link.key}
              href={hrefFor(link.hash)}
              className={cn(
                "text-lg font-normal leading-normal transition-colors",
                overlay
                  ? "text-on-dark/80 hover:text-on-dark"
                  : "text-ink-soft hover:text-ink",
              )}
            >
              {t(link.key)}
            </a>
          ))}
          <LocaleSwitcher inverted={overlay} />
          <a
            href={hrefFor("contact")}
            className={cn(
              "inline-flex items-center px-5 py-3 text-base font-medium transition-colors",
              overlay
                ? "bg-on-dark text-ink hover:bg-bg"
                : "bg-ink text-on-dark hover:bg-accent-deep",
            )}
          >
            {t("quote")}
          </a>
        </nav>

        <button
          type="button"
          className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={cn(
              "block h-px w-6 transition-transform",
              overlay ? "bg-on-dark" : "bg-ink",
              open && "translate-y-1.75 rotate-45",
            )}
          />
          <span
            className={cn(
              "block h-px w-6 transition-opacity",
              overlay ? "bg-on-dark" : "bg-ink",
              open && "opacity-0",
            )}
          />
          <span
            className={cn(
              "block h-px w-6 transition-transform",
              overlay ? "bg-on-dark" : "bg-ink",
              open && "-translate-y-1.75 -rotate-45",
            )}
          />
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="xl:hidden"
          aria-label="Primary"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center px-5 pb-10 pt-3 text-center">
            <div className="flex w-full flex-col items-center gap-5">
              {anchors.map((link) => (
                <a
                  key={link.key}
                  href={hrefFor(link.hash)}
                  className="font-display text-2xl tracking-[-0.02em] text-ink"
                  onClick={() => setOpen(false)}
                >
                  {t(link.key)}
                </a>
              ))}
            </div>
            <LocaleSwitcher className="mt-8" />
            <a
              href={hrefFor("contact")}
              className="mt-6 inline-flex bg-ink px-6 py-3.5 text-base font-medium text-on-dark"
              onClick={() => setOpen(false)}
            >
              {t("quote")}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
