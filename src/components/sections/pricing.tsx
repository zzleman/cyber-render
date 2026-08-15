import Image from "next/image";
import { useTranslations } from "next-intl";
import { plans, type Plan } from "@/data/plans";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { anchors } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function Pricing({ withHeading = true }: { withHeading?: boolean }) {
  const t = useTranslations("pricing");
  const tc = useTranslations("common");

  return (
    <section
      id={anchors.pricing}
      className={
        (withHeading ? "section-lg" : "section-flush") +
        " relative overflow-hidden border-b border-line surface-deep"
      }
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-[0.22]">
        <Image
          src="/renders/work-2.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[color-mix(in_oklab,var(--canvas)_40%,transparent)] to-[var(--canvas)]" />
      </div>

      <div className="container-page relative">
        {withHeading ? (
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        ) : null}

        <div className={cn("rate-sheet", withHeading ? "mt-12" : "mt-2")}>
          <table className="hidden w-full border-collapse text-left lg:table">
            <thead>
              <tr className="border-b border-(--rate-rule)">
                {(["plan", "machines", "cpu", "price"] as const).map(
                  (column) => (
                    <th
                      key={column}
                      scope="col"
                      className="px-8 py-4 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-(--rate-muted)"
                    >
                      {t(`columns.${column}`)}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {plans.map((plan) => (
                <tr
                  key={plan.slug}
                  className={cn(
                    "border-b border-(--rate-rule) last:border-b-0",
                    plan.badge === "new" && "rate-row-prime",
                  )}
                >
                  <th scope="row" className="px-8 py-6 font-semibold">
                    <span className="flex items-center gap-2.5 text-[1.0625rem] tracking-[-0.02em]">
                      {plan.name}
                      {plan.badge === "new" ? (
                        <span className="rate-badge">{tc("badgeNew")}</span>
                      ) : null}
                    </span>
                    <span className="mt-1 block max-w-64 text-xs font-normal leading-relaxed text-(--rate-muted)">
                      {t(`items.${plan.slug}.tagline`)}
                    </span>
                  </th>

                  <td className="px-8 py-6 text-sm uppercase tracking-[0.06em] text-(--rate-muted)">
                    {plan.machines}{" "}
                    {plan.machines === 1 ? tc("machine") : tc("machines")}
                  </td>

                  <td className="px-8 py-6">
                    <span className="block text-sm font-medium">
                      {plan.cpu ?? t("farmPower")}
                    </span>
                    {plan.coresLabel ? (
                      <span className="mt-0.5 block font-mono text-xs text-(--rate-muted)">
                        {plan.coresLabel}
                      </span>
                    ) : null}
                    {plan.ramGb ? (
                      <span className="mt-0.5 block font-mono text-xs text-(--rate-muted)">
                        {plan.ramGb} GB {tc("ram")}
                      </span>
                    ) : null}
                  </td>

                  <td className="px-8 py-6">
                    <PricePill plan={plan} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="lg:hidden">
            {plans.map((plan) => (
              <article
                key={plan.slug}
                className={cn(
                  "border-b border-(--rate-rule) px-5 py-6 last:border-b-0",
                  plan.badge === "new" && "rate-row-prime",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="flex items-center gap-2 text-[1.0625rem] font-semibold tracking-[-0.02em]">
                      {plan.name}
                      {plan.badge === "new" ? (
                        <span className="rate-badge">{tc("badgeNew")}</span>
                      ) : null}
                    </h3>
                    <p className="mt-1 max-w-xs text-xs leading-relaxed text-(--rate-muted)">
                      {t(`items.${plan.slug}.tagline`)}
                    </p>
                  </div>
                  <PricePill plan={plan} />
                </div>
                <p className="mt-4 text-xs uppercase tracking-[0.06em] text-(--rate-muted)">
                  {plan.machines}{" "}
                  {plan.machines === 1 ? tc("machine") : tc("machines")}
                  <span aria-hidden className="mx-2">
                    ·
                  </span>
                  {plan.cpu ?? t("farmPower")}
                  {plan.coresLabel ? ` (${plan.coresLabel})` : ""}
                  {plan.ramGb ? ` · ${plan.ramGb} GB ${tc("ram")}` : ""}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <ButtonLink href={`#${anchors.systems}`}>
            {tc("cta.selectSystem")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function PricePill({ plan }: { plan: Plan }) {
  const tc = useTranslations("common");

  return (
    <Link href="/contact" className="rate-pill">
      {plan.priceAzn ? (
        <span className="text-[0.9375rem]">
          {plan.priceAzn} {tc("perHour")}
        </span>
      ) : (
        <span className="text-[0.875rem]">{tc("onRequest")}</span>
      )}
    </Link>
  );
}
