import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { Pricing } from "@/components/sections/pricing";
import { SystemSelector } from "@/components/sections/system-selector";
import { pageMetadata } from "@/lib/metadata";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return pageMetadata(locale, "pricing", "/pricing");
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.pricing" });
  const tp = await getTranslations({ locale, namespace: "pricing" });

  return (
    <>
      <PageHero
        eyebrow={tp("eyebrow")}
        title={t("title")}
        lead={t("lead")}
      />
      <Pricing withHeading={false} />
      <SystemSelector />
    </>
  );
}
