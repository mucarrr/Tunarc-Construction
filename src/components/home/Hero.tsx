import { getTranslations } from "next-intl/server";
import { SiteMedia } from "@/components/ui/SiteMedia";
import { media } from "@/lib/media";

export async function Hero() {
  const t = await getTranslations("hero");
  const alts = await getTranslations("media.alts");

  return (
    <section className="relative min-h-svh overflow-hidden bg-ink">
      <SiteMedia
        asset={media.hero}
        alt={alts("hero")}
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-linear-to-r from-ink/88 via-ink/55 to-ink/15" />
      <div className="absolute inset-0 bg-linear-to-t from-ink/75 via-transparent to-ink/35" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[15%] bg-linear-to-b from-black/60 to-transparent" />

      <div className="hero-copy relative z-10 mx-auto flex min-h-svh max-w-6xl flex-col justify-end px-5 pb-16 pt-32 md:justify-center md:px-8 md:pb-24 md:pt-36">
        <div className="max-w-3xl">
          <p className="hero-eyebrow animate-rise text-xs font-semibold tracking-widest text-accent-light uppercase [text-shadow:0_1px_12px_rgba(0,0,0,0.55)] md:text-sm md:tracking-[0.2em]">
            {t("eyebrow")}
          </p>

          <h1 className="hero-title animate-rise-delay mt-5 font-display text-[clamp(2.5rem,6.6vw,5.15rem)] leading-[1.04] tracking-[-0.02em] text-on-dark whitespace-pre-line">
            {t("headline")}
          </h1>

          <p className="hero-sub animate-rise-delay-2 mt-6 max-w-xl text-base leading-relaxed text-on-dark/80 md:text-xl">
            {t("sub")}
          </p>

          <div className="hero-ctas animate-rise-delay-2 mt-8 flex flex-wrap items-center gap-3 md:mt-10 md:gap-4">
            <a
              href="#contact"
              className="hero-cta inline-flex items-center bg-on-dark px-4 py-3 text-sm font-medium tracking-wide text-ink transition-colors hover:bg-bg md:px-6 md:py-3.5 md:text-base"
            >
              {t("cta")}
            </a>
            <a
              href="#services"
              className="hero-cta inline-flex items-center border border-on-dark/35 px-4 py-3 text-sm font-medium text-on-dark transition-colors hover:border-accent-light hover:text-accent-light md:px-6 md:py-3.5 md:text-base"
            >
              {t("ctaSecondary")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
