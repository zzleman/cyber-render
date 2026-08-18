import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getCaseStudies } from "@/lib/case-studies";
import type { Locale } from "@/i18n/routing";
import { ActionLink } from "@/components/ui/button";
import { anchors } from "@/lib/nav";

export async function Cases({
  locale,
  limit,
  withHeading = true,
}: {
  locale: Locale;
  limit?: number;
  withHeading?: boolean;
}) {
  const t = await getTranslations({ locale, namespace: "cases" });
  const all = await getCaseStudies(locale);
  const items = limit ? all.slice(0, limit) : all;
  const empty = items.length === 0;

  return (
    <section
      id={anchors.cases}
      className={
        "border-b border-line surface-raised " +
        (!withHeading ? "section-flush" : "section")
      }
    >
      <div className="container-page">
        {withHeading ? (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="meta">{t("eyebrow")}</p>
              <h2 className="section-title mt-4 max-w-xl">{t("title")}</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted lg:col-span-5 lg:col-start-8">
              {t("subtitle")}
            </p>
          </div>
        ) : null}

        {empty ? (
          <p className="mt-10 max-w-xl text-sm leading-relaxed text-muted">
            {t("empty")}
          </p>
        ) : (
          <div className="mt-12 border-t border-line">
            {items.map((item) => (
              <Link
                key={item.slug}
                href={`/case-studies/${item.slug}`}
                className="group flex items-baseline justify-between gap-4 border-b border-line py-8"
              >
                <div>
                  <h3 className="display-3">{item.title}</h3>
                  {item.client ? (
                    <p className="meta mt-2">{item.client}</p>
                  ) : null}
                  {item.summary ? (
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                      {item.summary}
                    </p>
                  ) : null}
                </div>
                <ArrowUpRight
                  className="size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </Link>
            ))}
          </div>
        )}

        {limit && all.length > limit ? (
          <div className="mt-8">
            <ActionLink href="/case-studies">
              {t("allCases")}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </ActionLink>
          </div>
        ) : null}
      </div>
    </section>
  );
}
