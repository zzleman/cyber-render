"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Info } from "lucide-react";
import { quotablePlans } from "@/data/plans";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatDuration } from "@/lib/utils";
import { anchors } from "@/lib/nav";
import { cn } from "@/lib/utils";

function throughput(cores: number) {
  return Math.max(1, cores * 2) ** 0.85;
}

export function Calculator() {
  const t = useTranslations("calculator");
  const tc = useTranslations("common");

  const [cores, setCores] = useState(8);
  const [frames, setFrames] = useState(1);
  const [minutesPerFrame, setMinutesPerFrame] = useState(45);

  const durationLabels = {
    days: t("days"),
    hours: t("hours"),
    minutes: t("minutes"),
  };

  const baseMinutes = frames * minutesPerFrame;
  const userThroughput = throughput(cores);

  const rows = useMemo(
    () =>
      quotablePlans.map((plan) => {
        const planThroughput =
          Math.max(1, plan.threads) ** 0.85 * (plan.machines > 1 ? 0.92 : 1);
        const factor = planThroughput / userThroughput;
        const minutes = baseMinutes / factor;
        const cost = (minutes / 60) * (plan.priceAzn ?? 0);

        return {
          plan,
          minutes,
          cost,
          speedup: factor,
        };
      }),
    [baseMinutes, userThroughput],
  );

  const fastest = rows.reduce((best, row) =>
    row.minutes < best.minutes ? row : best,
  );

  return (
    <section
      id={anchors.calculator}
      className="border-b border-line surface-raised pt-6 pb-14 md:pt-8 md:pb-20"
    >
      <div className="container-page">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="mt-10 grid border-y border-line lg:grid-cols-[0.8fr_1.2fr]">
          <div className="border-b border-line py-8 lg:border-b-0 lg:border-r lg:py-9 lg:pr-10">
            <div className="flex flex-col gap-7">
              <Field
                label={t("yourCpu")}
                value={cores}
                min={2}
                max={64}
                step={2}
                suffix="C"
                onChange={setCores}
              />
              <Field
                label={t("frames")}
                value={frames}
                min={1}
                max={500}
                step={1}
                onChange={setFrames}
              />
              <Field
                label={t("minutesPerFrame")}
                value={minutesPerFrame}
                min={1}
                max={480}
                step={1}
                suffix={t("minutes")}
                onChange={setMinutesPerFrame}
              />
            </div>

            <div className="mt-9 border-t border-line pt-5">
              <p className="text-sm text-muted">{t("yourTime")}</p>
              <p className="figure-lg mt-2.5">
                {formatDuration(baseMinutes, durationLabels)}
              </p>
            </div>
          </div>

          <div className="py-8 lg:py-9 lg:pl-10">
            <p className="text-sm text-muted">{t("onCyber")}</p>

            <ul className="mt-6">
              {rows.map((row) => {
                const best = row.plan.slug === fastest.plan.slug;
                return (
                  <li
                    key={row.plan.slug}
                    className={cn(
                      "flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-line py-4",
                      best && "border-t-accent",
                    )}
                  >
                    <div className="min-w-28">
                      <p className="text-sm font-medium tracking-[-0.01em] text-heading">
                        {row.plan.name}
                      </p>
                      <p className="meta mt-0.5">{row.plan.coresLabel}</p>
                    </div>

                    <div className="text-right">
                      <p className="font-mono text-sm text-heading">
                        {formatDuration(row.minutes, durationLabels)}
                      </p>
                      <p className="mt-0.5 font-mono text-[0.6875rem] text-accent">
                        {t("speedup", { times: row.speedup.toFixed(1) })}
                      </p>
                    </div>

                    <div className="min-w-24 text-right">
                      <p className="text-[0.6875rem] text-muted">
                        {t("estCost")}
                      </p>
                      <p className="mt-0.5 font-mono text-[0.9375rem] font-medium text-heading">
                        {row.cost < 1 ? row.cost.toFixed(2) : Math.round(row.cost)}{" "}
                        <span className="text-xs font-normal text-muted">
                          AZN
                        </span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 flex max-w-xl items-start gap-2 border-t border-line pt-5 text-xs leading-relaxed text-muted">
              <Info className="mt-0.5 size-3.5 shrink-0" />
              {t("disclaimer")}
            </p>
          </div>
        </div>

        <p className="sr-only">{tc("loading")}</p>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  min,
  max,
  step,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label className="text-sm text-body">{label}</label>
        <span className="font-mono text-base font-medium text-heading">
          {value}
          {suffix ? (
            <span className="ml-1 text-[0.6875rem] font-normal text-muted">
              {suffix}
            </span>
          ) : null}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3.5 h-0.5 w-full cursor-pointer appearance-none rounded-none bg-line-strong outline-none transition-colors hover:bg-muted [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-2 [&::-moz-range-thumb]:rounded-[1px] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-accent [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-2 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[1px] [&::-webkit-slider-thumb]:bg-accent"
      />
    </div>
  );
}
