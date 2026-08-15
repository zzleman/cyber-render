import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getCaseStudies, type CaseStudy } from "@/lib/case-studies";
import type { Locale } from "@/i18n/routing";
import { ActionLink } from "@/components/ui/button";
import { anchors } from "@/lib/nav";

const structure = [
  "project",
  "problem",
  "system",
  "result",
  "beforeAfter",
] as const;

type StructureKey = (typeof structure)[number];

function caseSlots(item: CaseStudy) {
  const result = [item.renderTime, item.saving].filter(Boolean).join(" · ");
  const beforeAfter =
    item.before && item.after
      ? `${item.before} → ${item.after}`
      : item.before || item.after || "";

  return {
    project: item.title,
    problem: item.problem ?? "",
    system: item.plan ?? "",
    result,
    beforeAfter,
  } satisfies Record<StructureKey, string>;
}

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
          <>
            <ol className="mt-12 divide-y divide-line border-y border-line lg:grid lg:grid-cols-5 lg:divide-y-0">
              {structure.map((key, index) => (
                <li
                  key={key}
                  className="py-8 lg:border-l lg:border-line lg:px-6 lg:first:border-l-0 lg:first:pl-0"
                >
                  <p className="meta text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-[0.9375rem] font-medium tracking-[-0.02em] text-heading">
                    {t(`labels.${key}`)}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {key === "result" ? t("labels.resultHint") : "—"}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted">
              {t("empty")}
            </p>
          </>
        ) : (
          <div className="mt-12 border-t border-line">
            {items.map((item) => {
              const slots = caseSlots(item);
              return (
                <Link
                  key={item.slug}
                  href={`/case-studies/${item.slug}`}
                  className="group block border-b border-line py-10"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="display-3">{item.title}</h3>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </div>
                  {item.client ? (
                    <p className="meta mt-2">{item.client}</p>
                  ) : null}

                  <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
                    {structure.map((key, index) => (
                      <li key={key}>
                        <p className="meta">
                          {String(index + 1).padStart(2, "0")} ·{" "}
                          {t(`labels.${key}`)}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-body">
                          {slots[key] || "—"}
                        </p>
                      </li>
                    ))}
                  </ol>
                </Link>
              );
            })}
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
