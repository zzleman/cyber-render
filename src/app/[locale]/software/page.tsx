import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { Software } from "@/components/sections/software";
import { Contact } from "@/components/sections/contact";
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
  return pageMetadata(locale, "software", "/software");
}

export default async function SoftwarePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.software" });
  const ts = await getTranslations({ locale, namespace: "software" });

  return (
    <>
      <PageHero eyebrow={ts("eyebrow")} title={t("title")} lead={t("lead")} />
      <Software withHeading={false} />
      <Contact />
    </>
  );
}
