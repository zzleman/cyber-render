import { useTranslations } from "next-intl";
import { plans } from "@/data/plans";
import { WireframeGem } from "@/components/visuals/wireframe-gem";
import { anchors } from "@/lib/nav";

const cpuPlans = plans.filter((plan) => plan.cpu !== null);

/**
 * Fleet lineup — MegaRender's numbered columns, applied to machines rather
 * than steps. Specs stay in the rate table; this is the iron, indexed.
 */
export function Hardware() {
  const t = useTranslations("hardware");
  const tc = useTranslations("common");

  const peakMachines = Math.max(...plans.map((plan) => plan.machines));
  const peakThreads = Math.max(...plans.map((plan) => plan.threads));
  const peakRam = Math.max(...plans.map((plan) => plan.ramGb ?? 0));

  return (
    <section
      id={anchors.hardware}
      className="section overflow-hidden border-b border-line surface-deep"
    >
      <div className="container-page">
        <div className="flex items-start justify-between gap-10">
          <div className="max-w-lg">
            <h2 className="section-title">{t("title")}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {t("subtitle")}
            </p>
            <p className="meta mt-8">
              <span className="text-heading">{peakMachines}</span>
              <span className="ml-1.5">{t("fleet.machines")}</span>
              <span aria-hidden className="mx-3 text-line-strong">
                ·
              </span>
              <span className="text-heading">{peakThreads}</span>
              <span className="ml-1.5">{t("fleet.threads")}</span>
              <span aria-hidden className="mx-3 text-line-strong">
                ·
              </span>
              <span className="text-heading">{peakRam} GB</span>
              <span className="ml-1.5">{t("fleet.ram")}</span>
            </p>
          </div>

          <FleetShapes />
        </div>

        <ol className="mt-16 grid sm:grid-cols-2 lg:grid-cols-5">
          {cpuPlans.map((plan, index) => (
            <li
              key={plan.slug}
              className="relative border-t border-line py-8 sm:px-5 sm:py-10 lg:border-t-0 lg:px-6 lg:py-2 lg:first:pl-0 lg:[&:not(:first-child)]:border-l"
            >
              <div className="relative">
                <span className="figure-outline" aria-hidden>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index < cpuPlans.length - 1 ? (
                  <svg
                    className="fleet-arc hidden lg:block"
                    viewBox="0 0 160 56"
                    aria-hidden
                  >
                    <path d="M 4 42 C 48 6, 112 6, 156 42" />
                  </svg>
                ) : null}
              </div>

              <h3 className="display-3 mt-6">{plan.name}</h3>
              <p className="mt-2 font-mono text-xs text-body">{plan.cpu}</p>
              <p className="meta mt-1.5">
                {plan.coresLabel} {tc("cores")}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-xs text-muted">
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

function FleetShapes() {
  return (
    <div
      aria-hidden
      className="relative hidden h-28 w-44 shrink-0 lg:block"
    >
      <WireframeGem className="absolute top-0 right-0 w-[7.5rem] text-accent opacity-55" />
      <svg
        viewBox="0 0 80 88"
        className="absolute bottom-0 left-0 w-[4.25rem] text-accent opacity-40"
      >
        <path
          d="M40 6 L74 78 H6 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M40 6 L40 78"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.7"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}
