import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

type PageKey = "pricing" | "services" | "software" | "cases" | "faq" | "contact";

export async function pageMetadata(
  locale: string,
  key: PageKey,
  path: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: `pages.${key}` });
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;

  return {
    title: t("title"),
    description: t("lead"),
    alternates: {
      canonical: `${prefix}${path}`,
      languages: {
        az: path,
        en: `/en${path}`,
        ru: `/ru${path}`,
        "x-default": path,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("lead"),
    },
  };
}
