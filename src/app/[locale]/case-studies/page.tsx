import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { Cases } from "@/components/sections/cases";
import { Contact } from "@/components/sections/contact";
import { pageMetadata } from "@/lib/metadata";
import { routing, type Locale } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return pageMetadata(locale, "cases", "/case-studies");
}

export default async function CaseStudiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.cases" });
  const tc = await getTranslations({ locale, namespace: "cases" });

  return (
    <>
      <PageHero eyebrow={tc("eyebrow")} title={t("title")} lead={t("lead")} />
      <Cases locale={locale as Locale} withHeading={false} />
      <Contact />
    </>
  );
}
