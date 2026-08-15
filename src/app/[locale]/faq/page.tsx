import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/page-hero";
import { Faq } from "@/components/sections/faq";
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
  return pageMetadata(locale, "faq", "/faq");
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.faq" });
  const tf = await getTranslations({ locale, namespace: "faq" });

  return (
    <>
      <PageHero eyebrow={tf("eyebrow")} title={t("title")} lead={t("lead")} />
      <Faq withHeading={false} />
      <Contact />
    </>
  );
}
