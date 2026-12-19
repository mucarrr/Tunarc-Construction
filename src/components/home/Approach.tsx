import { getTranslations } from "next-intl/server";
import { AtmoGrid } from "@/components/ui/AtmoGrid";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SiteMedia } from "@/components/ui/SiteMedia";
import { media } from "@/lib/media";

const keys = ["innovation", "value", "energy"] as const;

export async function Approach() {
  const t = await getTranslations("approach");
  const alts = await getTranslations("media.alts");

  return (
    <section
      id="approach"
      className="relative scroll-mt-32 overflow-hidden py-14 md:py-20"
    >
      <AtmoGrid />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <ScrollReveal>
          <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl tracking-[-0.02em] text-ink md:text-5xl">
            {t("title")}
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-8">
          {keys.map((key, i) => (
            <ScrollReveal key={key} delay={i * 0.08}>
              <article>
                <div className="relative mb-4 aspect-4/3 overflow-hidden bg-bg-deep">
                  <SiteMedia
                    asset={media.approach[key]}
                    alt={alts(media.approach[key].altKey)}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="border-t border-accent/40 pt-4">
                  <h3 className="font-display text-2xl text-ink">
                    {t(`items.${key}.title`)}
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted">
                    {t(`items.${key}.body`)}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
