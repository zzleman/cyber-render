import { useTranslations } from "next-intl";
import { ArrowUpRight, Check } from "lucide-react";
import { plans, type Plan } from "@/data/plans";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, RevealItem, RevealList } from "@/components/ui/reveal";
import { anchors } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function Pricing({ withHeading = true }: { withHeading?: boolean }) {
  const t = useTranslations("pricing");
  const tc = useTranslations("common");

  return (
    <section
      id={anchors.pricing}
      className={
        (withHeading ? "section-lg" : "section-flush py-12") +
        " border-b border-line services-band"
      }
    >
      <div className="container-page">
          {withHeading ? (
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="slash-kicker">{t("eyebrow")}</p>
              <h2 className="section-title mt-4 text-white">{t("title")}</h2>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/65">
                {t("subtitle")}
              </p>
            </Reveal>
          ) : null}

          <RevealList
            className={cn(
              "grid gap-5 md:grid-cols-2 xl:grid-cols-3",
              withHeading ? "mt-12" : "mt-2",
            )}
          >
            {plans.map((plan) => (
              <RevealItem key={plan.slug} className="flex">
                <PlanCard plan={plan} />
              </RevealItem>
            ))}
          </RevealList>

          <div className="mt-10 text-center">
            <ButtonLink
              href={`#${anchors.systems}`}
              className="rounded-full bg-white text-ink-900 hover:bg-mint-200"
            >
              {tc("cta.selectSystem")}
            </ButtonLink>
          </div>
        </div>
    </section>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const t = useTranslations("pricing");
  const tc = useTranslations("common");
  const featured = plan.badge === "new";
  const features = t.raw(`items.${plan.slug}.bestFor`) as string[];

  const specs = [
    plan.machines === 1 ? `1 ${tc("machine")}` : `${plan.machines} ${tc("machines")}`,
    plan.cpu ?? t("farmPower"),
    plan.coresLabel ? `${plan.coresLabel} ${tc("cores")}` : null,
    plan.ramGb ? `${plan.ramGb} GB ${tc("ram")}` : null,
  ].filter(Boolean) as string[];

  return (
    <article
      className={cn(
        "flex h-full w-full flex-col rounded-3xl p-7 transition-transform duration-500 ease-out hover:-translate-y-1",
        featured
          ? "bg-accent text-accent-contrast xl:scale-[1.03]"
          : "border border-white/10 bg-[#173322] text-white",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[1.35rem] font-semibold tracking-[-0.03em]">
            {plan.name}
          </h3>
          <p
            className={cn(
              "mt-1 text-sm leading-relaxed",
              featured ? "text-ink-800/75" : "text-white/60",
            )}
          >
            {t(`items.${plan.slug}.tagline`)}
          </p>
        </div>
        {featured ? (
          <span className="rounded-full bg-ink-900 px-2.5 py-1 text-[0.625rem] font-semibold tracking-[0.08em] text-mint-200 uppercase">
            {tc("badgeNew")}
          </span>
        ) : null}
      </div>

      <p className="mt-8 flex items-end gap-2">
        {plan.priceAzn ? (
          <>
            <span className="text-[2.75rem] leading-none font-semibold tracking-[-0.04em]">
              {plan.priceAzn}
            </span>
            <span
              className={cn(
                "mb-1 rounded-full px-2.5 py-1 text-xs",
                featured ? "bg-white/35 text-ink-900" : "bg-white/10 text-white/70",
              )}
            >
              {tc("perHour")}
            </span>
          </>
        ) : (
          <span className="text-[1.75rem] leading-none font-semibold tracking-[-0.03em]">
            {tc("onRequest")}
          </span>
        )}
      </p>

      <ButtonLink
        href="/contact"
        className={cn(
          "mt-6 w-full rounded-full",
          featured
            ? "border-transparent bg-white text-ink-900 hover:bg-mint-100"
            : "border border-accent bg-transparent text-white hover:bg-accent hover:text-accent-contrast",
        )}
      >
        {tc("cta.start")}
        <ArrowUpRight className="size-4" />
      </ButtonLink>

      <ul className="mt-6 flex flex-1 flex-col gap-2.5 border-t border-current/15 pt-6">
        {specs.map((spec) => (
          <li key={spec} className="flex items-start gap-2.5 text-sm">
            <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
            {spec}
          </li>
        ))}
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-sm">
            <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}
