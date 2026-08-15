import { getTranslations } from "next-intl/server";
import { site } from "@/data/site";
import { plans } from "@/data/plans";
import type { Locale } from "@/i18n/routing";

export async function StructuredData({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "meta" });
  const tf = await getTranslations({ locale, namespace: "faq" });

  const faqCategories = [
    "general",
    "render",
    "systems",
    "files",
    "price",
    "support",
  ] as const;

  const questions = faqCategories.flatMap(
    (category) => tf.raw(`items.${category}`) as { q: string; a: string }[],
  );

  const graph = [
    {
      "@type": "Organization",
      "@id": `${site.url}#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/logo-ca.png`,
      foundingDate: String(site.foundedYear),
      telephone: site.phone,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.addressLine,
        addressLocality: "Baku",
        addressCountry: "AZ",
      },
      sameAs: [site.social.instagram, site.social.facebook],
    },
    {
      "@type": "Service",
      name: "Cyber Render — rendering & workstation rental",
      provider: { "@id": `${site.url}#organization` },
      areaServed: "AZ",
      description: t("description"),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Render plans",
        itemListElement: plans
          .filter((plan) => plan.priceAzn !== null)
          .map((plan) => ({
            "@type": "Offer",
            name: plan.name,
            price: plan.priceAzn,
            priceCurrency: "AZN",
            eligibleDuration: {
              "@type": "QuantitativeValue",
              value: 1,
              unitCode: "HUR",
            },
          })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: questions.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  );
}
