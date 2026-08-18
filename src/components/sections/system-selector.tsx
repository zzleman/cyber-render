"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, RotateCcw } from "lucide-react";
import {
  defaultWeight,
  defaultWorkload,
  weightIds,
  workloadIds,
  recommendMachine,
  type WeightId,
  type WorkloadId,
} from "@/data/selector";
import { ButtonLink, Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { anchors } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function SystemSelector() {
  const t = useTranslations("selector");
  const tp = useTranslations("pricing");
  const tc = useTranslations("common");
  const [workload, setWorkload] = useState<WorkloadId>(defaultWorkload);
  const [weight, setWeight] = useState<WeightId>(defaultWeight);

  const recommended = recommendMachine(workload, weight);
  const isDefault = workload === defaultWorkload && weight === defaultWeight;

  return (
    <section
      id={anchors.systems}
      className="border-b border-line surface-raised pt-14 pb-10 md:pt-20 md:pb-12"
    >
      <div className="container-page">
        <Reveal>
          <h2 className="section-title max-w-xl">{t("title")}</h2>
          <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
            {t("subtitle")}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="flex flex-col gap-9 lg:col-span-7">
            <Step index="01" label={t("step1")}>
              <div className="grid gap-px bg-line sm:grid-cols-2">
                {workloadIds.map((id) => (
                  <Option
                    key={id}
                    selected={workload === id}
                    onClick={() => setWorkload(id)}
                    label={t(`workloads.${id}.label`)}
                    hint={t(`workloads.${id}.hint`)}
                  />
                ))}
              </div>
            </Step>

            <Step index="02" label={t("step2")}>
              <div className="grid gap-px bg-line sm:grid-cols-3">
                {weightIds.map((id) => (
                  <Option
                    key={id}
                    selected={weight === id}
                    onClick={() => setWeight(id)}
                    label={t(`weights.${id}.label`)}
                    hint={t(`weights.${id}.hint`)}
                  />
                ))}
              </div>
            </Step>

            {isDefault ? (
              <p className="meta">{t("defaultHint")}</p>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                className="-ml-3.5 self-start"
                onClick={() => {
                  setWorkload(defaultWorkload);
                  setWeight(defaultWeight);
                }}
              >
                <RotateCcw className="size-3.5" />
                {t("reset")}
              </Button>
            )}
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-sm text-muted">{t("result")}</p>

            <div
              aria-live="polite"
              className="mt-4 border-t border-line pt-6"
            >
              <h3 className="section-title">{recommended.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {tp(`items.${recommended.slug}.tagline`)}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 font-mono text-xs">
                <Spec
                  label={tc("cpu")}
                  value={recommended.cpu ?? tc("onRequest")}
                />
                <Spec
                  label={tc("cores")}
                  value={recommended.coresLabel ?? tc("onRequest")}
                />
                <Spec
                  label={tc("ram")}
                  value={
                    recommended.ramGb
                      ? `${recommended.ramGb} GB`
                      : tc("perProject")
                  }
                />
                <Spec
                  label={tp("columns.machines")}
                  value={`${recommended.machines} ${
                    recommended.machines === 1 ? tc("machine") : tc("machines")
                  }`}
                />
              </dl>

              <p className="mt-6 text-sm leading-relaxed text-body">
                {t(`reasons.${weight}`)}
              </p>

              <p className="mt-7 flex items-baseline gap-2">
                {recommended.priceAzn ? (
                  <>
                    <span className="figure-lg">{recommended.priceAzn}</span>
                    <span className="figure-unit">{tc("perHour")}</span>
                  </>
                ) : (
                  <span className="figure-unit">{tc("onRequest")}</span>
                )}
              </p>

              <ButtonLink href="/contact" size="lg" className="mt-7 w-full">
                {tc("cta.start")}
                <ArrowRight className="size-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-4 flex items-baseline gap-3">
        <span className="meta">{index}</span>
        <h3 className="text-sm font-medium text-heading">{label}</h3>
      </div>
      {children}
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[0.625rem] uppercase tracking-[0.08em] text-muted">
        {label}
      </dt>
      <dd className="mt-1 text-heading">{value}</dd>
    </div>
  );
}

function Option({
  label,
  hint,
  selected,
  onClick,
}: {
  label: string;
  hint: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "border-l-2 py-3.5 pl-[0.875rem] pr-4 text-left transition-colors duration-150",
        selected
          ? "border-l-accent bg-accent-soft"
          : "border-l-transparent bg-surface hover:bg-surface-2",
      )}
    >
      <span className="block text-sm font-medium text-heading">{label}</span>
      <span className="mt-0.5 block text-xs text-muted">{hint}</span>
    </button>
  );
}
