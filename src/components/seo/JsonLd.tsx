import { getSiteUrl, site } from "@/lib/site";

export function SiteJsonLd() {
  const siteUrl = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: site.legalName,
        url: siteUrl,
        email: site.email,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/brand/logo-mark.png`,
          width: 512,
          height: 512,
        },
        image: `${siteUrl}/og/en.jpg`,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: site.legalName,
        inLanguage: ["en", "el"],
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
