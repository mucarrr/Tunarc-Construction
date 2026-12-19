import { getTranslations } from "next-intl/server";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SiteMedia } from "@/components/ui/SiteMedia";
import { cn } from "@/lib/cn";
import { media } from "@/lib/media";

const keys = [
  "construction",
  "architecture",
  "management",
  "mep",
  "energy",
] as const;

export async function Services() {
  const t = await getTranslations("services");
  const alts = await getTranslations("media.alts");

  return (
    <section id="services" className="scroll-mt-32 bg-bg py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <ScrollReveal>
          <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl tracking-[-0.02em] text-ink md:text-5xl">
            {t("title")}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            {t("sub")}
          </p>
        </ScrollReveal>

        <ul className="mt-10 divide-y divide-line border-y border-line">
          {keys.map((key, i) => {
            const reverse = i % 2 === 1;

            return (
              <ScrollReveal key={key} delay={i * 0.05}>
                <li
                  className={cn(
                    "grid items-center gap-5 py-4 md:gap-8 md:py-5",
                    reverse
                      ? "md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
                      : "md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]",
                  )}
                >
                  <div
                    className={cn(
                      "relative aspect-16/10 overflow-hidden bg-bg-deep",
                      reverse && "md:order-2",
                    )}
                  >
                    <SiteMedia
                      asset={media.services[key]}
                      alt={alts(media.services[key].altKey)}
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                  </div>
                  <div className={cn(reverse && "md:order-1")}>
                    <h3 className="font-display text-2xl text-ink md:text-3xl">
                      {t(`items.${key}.title`)}
                    </h3>
                    <p className="mt-3 text-lg leading-relaxed text-ink-soft">
                      {t(`items.${key}.body`)}
                    </p>
                  </div>
                </li>
              </ScrollReveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
