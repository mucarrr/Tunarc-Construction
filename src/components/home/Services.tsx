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
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-end lg:gap-12">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase">
                {t("eyebrow")}
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[1.06] tracking-[-0.02em] text-ink md:text-5xl">
                {t("title")}
              </h2>
            </div>

            <p className="max-w-xl text-lg leading-relaxed text-muted lg:pb-1">
              {t("sub")}
            </p>
          </div>
        </ScrollReveal>

        <ul className="mt-10 divide-y divide-line border-y border-line">
          {keys.map((key, i) => {
            const reverse = i % 2 === 1;
            const index = String(i + 1).padStart(2, "0");

            return (
              <ScrollReveal key={key} delay={i * 0.05}>
                <li
                  className={cn(
                    "group -mx-4 grid items-center gap-5 px-4 py-4 transition-colors duration-300 hover:bg-surface/60 md:-mx-6 md:gap-8 md:px-6 md:py-5",
                    reverse
                      ? "md:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)]"
                      : "md:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]",
                  )}
                >
                  <div
                    className={cn(
                      "relative aspect-video overflow-hidden bg-bg-deep",
                      reverse && "md:order-2",
                    )}
                  >
                    <SiteMedia
                      asset={media.services[key]}
                      alt={alts(media.services[key].altKey)}
                      sizes="(max-width: 768px) 100vw, 36vw"
                      className="transition-all duration-700 ease-out md:saturate-[0.82] md:group-hover:scale-[1.05] md:group-hover:saturate-100"
                    />
                  </div>

                  <div className={cn(reverse && "md:order-1")}>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-xl leading-none text-accent/55 tabular-nums transition-colors duration-300 group-hover:text-accent md:text-2xl">
                        {index}
                      </span>
                      <span
                        className="h-px w-8 bg-accent/40 transition-all duration-300 group-hover:w-12 group-hover:bg-accent"
                        aria-hidden
                      />
                    </div>

                    <h3 className="mt-2 font-display text-2xl leading-[1.12] tracking-[-0.015em] text-ink md:text-3xl">
                      {t(`items.${key}.title`)}
                    </h3>

                    <p className="mt-2.5 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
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
