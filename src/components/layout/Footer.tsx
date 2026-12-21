import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { formatSiteAddress, site, siteAddressMapsUrl } from "@/lib/site";

const anchors = [
  { hash: "services", key: "services" as const },
  { hash: "approach", key: "approach" as const },
  { hash: "about", key: "about" as const },
  { hash: "contact", key: "contact" as const },
];

function formatWhatsApp(digits: string) {
  if (digits.startsWith("30") && digits.length === 12) {
    return `+30 ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
  }
  return `+${digits}`;
}

export async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const wa = await getTranslations("whatsapp");
  const locale = await getLocale();
  const address = formatSiteAddress(locale === "el" ? "el" : "en");
  const year = new Date().getFullYear();
  const waDigits = site.whatsapp.replace(/\D/g, "");
  const waHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(wa("prefill"))}`
    : null;

  return (
    <footer className="bg-footer text-on-dark">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-8 md:grid-cols-[1.25fr_0.75fr_1fr] md:gap-10 md:px-8 md:py-10">
        <div>
          <Link
            href="/"
            className="relative block h-24 w-[11.35rem] md:h-28 md:w-53"
          >
            <Image
              src="/brand/logo-dark.svg"
              alt="TUNARC"
              fill
              className="object-contain object-left"
            />
          </Link>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-on-dark/70">
            {t("tagline")}
          </p>
        </div>

        <nav aria-label={t("explore")}>
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
            {t("explore")}
          </p>
          <ul className="mt-5 space-y-3">
            {anchors.map((link) => (
              <li key={link.key}>
                <a
                  href={`/${locale}#${link.hash}`}
                  className="text-base text-on-dark/70 transition-colors hover:text-on-dark"
                >
                  {nav(link.key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-medium tracking-[0.18em] text-accent uppercase">
            {t("contact")}
          </p>
          <div className="mt-5 space-y-3 text-base">
            <a
              href={`mailto:${site.email}`}
              className="block text-accent transition-colors hover:text-on-dark"
            >
              {site.email}
            </a>
            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-on-dark/70 transition-colors hover:text-on-dark"
              >
                WhatsApp · {formatWhatsApp(waDigits)}
              </a>
            ) : null}
            <a
              href={siteAddressMapsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="block whitespace-pre-line text-on-dark/70 transition-colors hover:text-on-dark"
            >
              {address}
            </a>
            <Link
              href="/privacy"
              className="block text-on-dark/70 transition-colors hover:text-on-dark"
            >
              {t("privacy")}
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-on-dark/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-3 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="text-sm text-on-dark/55">
            © {year} {site.legalName}. {t("rights")}
          </p>
          <a
            href="https://merveucar.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-on-dark/55 transition-colors hover:text-on-dark"
          >
            madeby merveucar.dev
          </a>
        </div>
      </div>
    </footer>
  );
}
