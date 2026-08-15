"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { planBySlug } from "@/data/plans";
import { Button } from "@/components/ui/button";
import { formatDuration } from "@/lib/utils";
import { anchors } from "@/lib/nav";

const studio = planBySlug("studio")!;

function throughput(threads: number) {
  return Math.max(1, threads) ** 0.85;
}

export type BeforeAfterCopy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  yourPc: string;
  cyberRender: string;
  howTo: string;
  resultHint: string;
  pendingNote: string;
  cta: string;
  minutesPerFrame: string;
  frames: string;
  yourCpu: string;
  days: string;
  hours: string;
  minutes: string;
  speedup: string;
  disclaimer: string;
};

export function BeforeAfterBoard({ copy }: { copy: BeforeAfterCopy }) {
  const [cores, setCores] = useState(8);
  const [frames, setFrames] = useState(1);
  const [minutesPerFrame, setMinutesPerFrame] = useState(45);
  const [revealed, setRevealed] = useState(false);

  const labels = {
    days: copy.days,
    hours: copy.hours,
    minutes: copy.minutes,
  };

  const yourMinutes = frames * minutesPerFrame;

  const cyber = useMemo(() => {
    const factor =
      throughput(studio.threads) / throughput(Math.max(1, cores * 2));
    return { minutes: yourMinutes / factor, speedup: factor };
  }, [cores, yourMinutes]);

  return (
    <section
      id={anchors.beforeAfter}
      className="section border-b border-line surface-deep"
    >
      <div className="container-page">
        <p className="meta">{copy.eyebrow}</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="section-title max-w-xl lg:col-span-7">{copy.title}</h2>
          <p className="max-w-sm text-sm leading-relaxed text-muted lg:col-span-5 lg:col-start-8">
            {copy.subtitle}
          </p>
        </div>

        <div
          id={anchors.calculator}
          className="mt-12 grid border-t border-line md:grid-cols-[1fr_auto_1fr]"
        >
          <article className="py-10 md:pr-10">
            <p className="meta">{copy.yourPc}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {copy.howTo}
            </p>
            <p className="figure-lg mt-6">
              {formatDuration(yourMinutes, labels)}
            </p>

            <div className="mt-10 flex flex-col gap-6">
              <NumberField
                label={copy.minutesPerFrame}
                value={minutesPerFrame}
                min={1}
                max={480}
                onChange={setMinutesPerFrame}
              />
              <NumberField
                label={copy.frames}
                value={frames}
                min={1}
                max={500}
                onChange={setFrames}
              />
              <NumberField
                label={copy.yourCpu}
                value={cores}
                min={2}
                max={64}
                step={2}
                onChange={setCores}
              />
            </div>

            <Button
              size="lg"
              className="mt-10"
              onClick={() => setRevealed(true)}
            >
              {copy.cta}
              <ArrowRight className="size-4" />
            </Button>
          </article>

          <div aria-hidden className="hidden items-center px-4 md:flex">
            <span className="service-index">vs</span>
          </div>

          <article className="border-t border-line py-10 md:border-t-0 md:border-l md:pl-10">
            <p className="meta">{copy.cyberRender}</p>
            <p className="figure-lg mt-6">
              {revealed ? formatDuration(cyber.minutes, labels) : "—"}
            </p>
            <p className="mt-3 text-sm text-muted">
              {revealed
                ? `${studio.name} · ${studio.coresLabel} · ${copy.speedup.replace("{times}", cyber.speedup.toFixed(1))}`
                : copy.resultHint}
            </p>
          </article>
        </div>

        <p className="mt-8 max-w-2xl text-xs leading-relaxed text-muted">
          {revealed ? copy.disclaimer : copy.pendingNote}
        </p>
      </div>
    </section>
  );
}

function NumberField({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-4">
        <span className="text-sm text-body">{label}</span>
        <span className="font-mono text-sm text-heading">{value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 h-0.5 w-full cursor-pointer appearance-none bg-line-strong [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-2 [&::-moz-range-thumb]:rounded-[1px] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-accent [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-2 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[1px] [&::-webkit-slider-thumb]:bg-accent"
      />
    </label>
  );
}
