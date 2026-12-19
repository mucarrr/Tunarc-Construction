import { getTranslations } from "next-intl/server";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SiteMedia } from "@/components/ui/SiteMedia";
import { media } from "@/lib/media";

export async function About() {
  const t = await getTranslations("about");
  const alts = await getTranslations("media.alts");

  return (
    <section id="about" className="scroll-mt-32 bg-ink text-on-dark">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-12 md:px-8 md:py-20">
        <ScrollReveal>
          <div className="relative aspect-16/11 overflow-hidden bg-ink-soft">
            <SiteMedia
              asset={media.about}
              alt={alts("about")}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </ScrollReveal>

        <div>
          <ScrollReveal>
            <p className="text-sm font-semibold tracking-[0.2em] text-accent-light uppercase">
              {t("eyebrow")}
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.1] tracking-[-0.02em] whitespace-pre-line sm:text-4xl lg:text-5xl">
              {t("title")}
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-on-dark/75 md:text-xl">
              {t("body")}
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
