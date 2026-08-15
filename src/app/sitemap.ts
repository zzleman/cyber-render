import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { locales, routing } from "@/i18n/routing";
import { getCaseStudies } from "@/lib/case-studies";

const staticPaths = [
  "",
  "/services",
  "/pricing",
  "/software",
  "/case-studies",
  "/faq",
  "/contact",
];

function url(locale: string, path: string) {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return `${site.url}${prefix}${path}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  for (const path of staticPaths) {
    entries.push({
      url: url(routing.defaultLocale, path),
      lastModified: new Date(),
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((locale) => [locale, url(locale, path)]),
        ),
      },
    });
  }

  const cases = await getCaseStudies(routing.defaultLocale);
  for (const item of cases) {
    entries.push({
      url: url(routing.defaultLocale, `/case-studies/${item.slug}`),
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.6,
      alternates: {
        languages: Object.fromEntries(
          locales.map((locale) => [
            locale,
            url(locale, `/case-studies/${item.slug}`),
          ]),
        ),
      },
    });
  }

  return entries;
}
