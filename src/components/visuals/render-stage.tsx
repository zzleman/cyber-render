"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { gallery } from "@/data/gallery";

const frame = gallery[0]?.src ?? "/renders/work-1.webp";

const TOTAL_FRAMES = 48;
const DONE_FRAMES = 31;

/** Fixed positions so the markup is identical on server and client. */
const buckets = [
  { top: "18%", left: "54%", width: "9%", height: "13%" },
  { top: "44%", left: "68%", width: "8%", height: "11%" },
  { top: "62%", left: "57%", width: "10%", height: "14%" },
  { top: "27%", left: "82%", width: "8%", height: "12%" },
];

/**
 * The hero image is a render viewport, not a decorated photograph: the left of
 * the frame carries the wireframe pass, the right the finished frame, and the
 * visitor wipes between them. Buckets only sit on the side that is rendering,
 * and the strip underneath is the frame queue.
 */
export function RenderStage() {
  const t = useTranslations("hero.stage");
  const [split, setSplit] = useState(44);

  return (
    <figure
      className="render-stage"
      style={{ "--split": `${split}%` } as CSSProperties}
    >
      <div className="render-stage-bar">
        <span className="text-heading">render_hall_v07.max</span>
        <span aria-hidden>/</span>
        <span>Corona 12</span>
        <span aria-hidden className="hidden sm:inline">
          /
        </span>
        <span className="hidden sm:inline">3840 × 2160</span>
        <span className="ml-auto hidden md:inline">128 {t("threads")}</span>
      </div>

      <div className="render-stage-view">
        <div className="render-stage-pass">
          <Image
            src={frame}
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover saturate-[0.9] contrast-[1.05]"
          />
        </div>

        <div className="render-stage-pass render-stage-wire">
          <Image
            src={frame}
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
          <WireMesh />
        </div>

        <div className="render-stage-buckets" aria-hidden>
          {buckets.map((bucket) => (
            <span
              key={`${bucket.top}-${bucket.left}`}
              className="render-stage-bucket"
              style={bucket}
            />
          ))}
        </div>

        <span className="render-stage-tag left-2.5">{t("wire")}</span>
        <span className="render-stage-tag right-2.5">{t("beauty")}</span>

        <span className="render-stage-handle" aria-hidden />

        <input
          type="range"
          min={8}
          max={92}
          step={1}
          value={split}
          aria-label={t("compare")}
          onChange={(event) => setSplit(Number(event.target.value))}
          className="render-stage-range"
        />
      </div>

      <figcaption className="render-stage-foot">
        <div className="render-stage-frames" aria-hidden>
          {Array.from({ length: TOTAL_FRAMES }, (_, index) => (
            <span
              key={index}
              className={
                "render-stage-tick" +
                (index < DONE_FRAMES
                  ? " render-stage-tick-done"
                  : index === DONE_FRAMES
                    ? " render-stage-tick-active"
                    : "")
              }
            />
          ))}
        </div>

        <p className="mt-2.5 flex flex-wrap items-baseline gap-x-3 font-mono text-[0.6875rem] text-muted">
          <span>
            <span className="text-heading">
              {DONE_FRAMES}/{TOTAL_FRAMES}
            </span>{" "}
            {t("frames")}
          </span>
          <span aria-hidden className="text-line-strong">
            ·
          </span>
          <span>
            {t("elapsed")} <span className="text-heading">02:41</span>
          </span>
          <span aria-hidden className="text-line-strong">
            ·
          </span>
          <span>
            <span className="text-heading">5</span> {t("nodes")}
          </span>
          <span aria-hidden className="text-line-strong">
            ·
          </span>
          <span>
            <span className="text-heading">160</span> {t("threads")}
          </span>
        </p>
      </figcaption>
    </figure>
  );
}

/** Triangulated overlay standing in for the viewport's wireframe display. */
function WireMesh() {
  return (
    <svg className="render-stage-mesh" aria-hidden>
      <defs>
        <pattern
          id="cr-wire-mesh"
          width="52"
          height="52"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0 H52 M0 0 V52 M52 0 L0 52"
            stroke="currentColor"
            strokeWidth="0.7"
            fill="none"
          />
          <path
            d="M-3 0 H3 M0 -3 V3 M49 52 H55 M52 49 V55"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="none"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#cr-wire-mesh)" />
    </svg>
  );
}
