"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import {
  software,
  softwareCategoryIds,
  type SoftwareItem,
} from "@/data/software";
import { AnimatePresence, motion } from "motion/react";
import { anchors } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { Reveal, rise, stagger } from "@/components/ui/reveal";

const tabs = ["all", ...softwareCategoryIds] as const;
type Tab = (typeof tabs)[number];

export function Software({ withHeading = true }: { withHeading?: boolean }) {
  const t = useTranslations("software");
  const [tab, setTab] = useState<Tab>("all");

  const items =
    tab === "all"
      ? software
      : software.filter((item) => item.category === tab);

  return (
    <section
      id={anchors.software}
      className={
        (withHeading ? "section" : "section-flush") +
        " border-b border-line surface-deep"
      }
    >
      <div className="container-page">
        {withHeading ? (
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="slash-kicker">{t("eyebrow")}</p>
            <h2 className="section-title mt-4">{t("title")}</h2>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">
              {t("subtitle")}
            </p>
          </Reveal>
        ) : null}

        <div
          className={cn(
            "flex flex-wrap justify-center gap-2",
            withHeading ? "mt-10" : "mt-2",
          )}
        >
          {tabs.map((id) => {
            const selected = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  selected
                    ? "border-heading bg-heading text-canvas"
                    : "border-line bg-canvas text-heading hover:border-heading",
                )}
              >
                {id === "all" ? t("all") : t(`categories.${id}`)}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.ul
            key={tab}
            className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
            initial="hidden"
            animate="show"
            variants={stagger}
          >
            {items.map((item) => (
              <SoftwareCard key={item.name} item={item} />
            ))}
          </motion.ul>
        </AnimatePresence>

        <p className="mt-10 max-w-2xl text-center text-xs leading-relaxed text-muted mx-auto">
          {t("note")}
        </p>
      </div>
    </section>
  );
}

function SoftwareCard({ item }: { item: SoftwareItem }) {
  const meta = [item.version, item.renderers?.join(" / ")]
    .filter(Boolean)
    .join(" · ");

  return (
    <motion.li
      variants={rise}
      className="flex min-h-[11rem] flex-col items-center justify-center gap-4 rounded-xl border border-line bg-surface px-4 py-7 text-center transition-transform duration-500 hover:-translate-y-1"
    >
      <span className="flex size-16 items-center justify-center rounded-lg bg-mint-100">
        {item.icon ? (
          <Image
            src={item.icon}
            alt=""
            width={52}
            height={52}
            unoptimized
            className="size-12 object-contain"
          />
        ) : (
          <span className="text-2xl font-semibold text-ink-800">
            {item.name.charAt(0)}
          </span>
        )}
      </span>
      <span>
        <span className="block text-[1.0625rem] font-semibold tracking-[-0.02em] text-heading">
          {item.name}
        </span>
        {meta ? (
          <span className="mt-1 block font-mono text-xs text-muted">{meta}</span>
        ) : null}
      </span>
    </motion.li>
  );
}
