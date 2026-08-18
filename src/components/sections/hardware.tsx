import { useTranslations } from "next-intl";
import { ChevronsRight } from "lucide-react";
import { plans } from "@/data/plans";
import { CountUp } from "@/components/ui/count-up";
import { Reveal, RevealItem, RevealList } from "@/components/ui/reveal";
import { anchors } from "@/lib/nav";

export function Hardware() {
  const t = useTranslations("hardware");

  const peakMachines = Math.max(...plans.map((plan) => plan.machines));
  const peakThreads = Math.max(...plans.map((plan) => plan.threads));
  const peakRam = Math.max(...plans.map((plan) => plan.ramGb ?? 0));
  const peakCores = Math.max(...plans.map((plan) => plan.cores));

  const stats = [
    { value: peakMachines, suffix: "+", label: t("fleet.machines") },
    { value: peakThreads, suffix: "+", label: t("fleet.threads") },
    { value: peakRam, suffix: " GB", label: t("fleet.ram") },
    { value: peakCores, suffix: "+", label: t("fleet.cores") },
  ];

  return (
    <section
      id={anchors.hardware}
      className="section overflow-hidden border-b border-line surface-deep"
    >
      <div className="container-page">
        <Reveal>
          <p className="slash-kicker">{t("eyebrow")}</p>
          <h2 className="section-title mt-4 max-w-2xl">{t("title")}</h2>
          <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-muted">
            {t("subtitle")}
          </p>
        </Reveal>

        <RevealList className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <RevealItem
              key={stat.label}
              className="relative py-8 text-center sm:px-4 lg:py-2"
            >
              {index > 0 ? (
                <span
                  aria-hidden
                  className="absolute top-1/2 left-0 hidden -translate-x-1/2 -translate-y-1/2 lg:flex"
                >
                  <span className="flex size-8 items-center justify-center rounded-full bg-accent text-accent-contrast">
                    <ChevronsRight className="size-4" strokeWidth={2.5} />
                  </span>
                </span>
              ) : null}
              <p className="figure-lg text-[2.75rem] md:text-[3.35rem]">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm text-muted">{stat.label}</p>
            </RevealItem>
          ))}
        </RevealList>

        <p className="mt-8 text-center text-xs text-muted">
          {t("values.storage")}
          <span aria-hidden className="mx-2 text-line-strong">
            ·
          </span>
          {t("values.network")}
        </p>
      </div>
    </section>
  );
}
