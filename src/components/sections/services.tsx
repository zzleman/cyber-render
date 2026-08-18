"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { services, type Service } from "@/data/services";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/button";
import { rise, stagger } from "@/components/ui/reveal";
import { anchors } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export function Services({ withHeading = true }: { withHeading?: boolean }) {
  const t = useTranslations("services");
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(1);

  const scrollByCard = (direction: -1 | 1) => {
    const next = Math.min(
      services.length - 1,
      Math.max(0, active + direction),
    );
    setActive(next);
    const root = scroller.current;
    const card = root?.querySelectorAll("[data-service-card]")[next];
    card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  return (
    <section
      id={anchors.services}
      className={
        (withHeading ? "section" : "section-flush py-12") +
        " border-b border-line services-band"
      }
    >
      <div className="container-page">
          {withHeading ? (
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <p className="slash-kicker">{t("eyebrow")}</p>
                <h2 className="section-title mt-4 text-white">{t("title")}</h2>
                <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-white/65">
                  {t("subtitle")}
                </p>
              </div>
              <ButtonLink
                href="/services"
                className="shrink-0 rounded-full border-transparent bg-white text-ink-900 hover:bg-mint-200"
              >
                {t("viewAll")}
                <ArrowRight className="size-4" />
              </ButtonLink>
            </div>
          ) : null}

          <div className={cn("relative", withHeading ? "mt-14" : "mt-2")}>
            {/*
             * The stagger lives on the rail, not the cards: cards sitting off
             * the right edge would otherwise never enter view and stay blank
             * until swiped to.
             */}
            <motion.div
              ref={scroller}
              className="flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto px-1 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: "some", margin: "80px 0px" }}
              variants={stagger}
            >
              {services.map((service, index) => (
                <ServiceSlide
                  key={service.id}
                  service={service}
                  active={active === index}
                  onActivate={() => setActive(index)}
                />
              ))}
            </motion.div>

            <div className="mt-4 flex justify-center gap-2">
              <button
                type="button"
                aria-label={t("prev")}
                onClick={() => scrollByCard(-1)}
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-accent hover:text-accent"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                aria-label={t("next")}
                onClick={() => scrollByCard(1)}
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-accent hover:text-accent"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
    </section>
  );
}

function ServiceSlide({
  service,
  active,
  onActivate,
}: {
  service: Service;
  active: boolean;
  onActivate: () => void;
}) {
  const t = useTranslations("services");
  const title = t(`items.${service.id}.title`);
  const summary = t(`items.${service.id}.summary`);
  const cta = t(`items.${service.id}.cta`);

  return (
    <motion.div
      variants={rise}
      className="w-[min(100%,20.5rem)] shrink-0 snap-center"
    >
    <Link
      href={service.href}
      data-service-card
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={cn(
        "group flex h-full w-full flex-col overflow-hidden rounded-2xl",
        "bg-[#173322] text-white",
        "transition-[background-color,color,transform,box-shadow] duration-500 ease-out",
        "hover:bg-accent hover:text-accent-contrast hover:shadow-[0_16px_40px_rgba(0,0,0,0.28)]",
        active &&
          "bg-accent text-accent-contrast shadow-[0_16px_40px_rgba(0,0,0,0.28)]",
      )}
    >
      <span className="relative block aspect-[5/4] overflow-hidden bg-mint-200">
        <Image
          src={service.icon}
          alt=""
          fill
          sizes="320px"
          className="object-cover grayscale transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center bg-black/10",
            "opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100",
            active && "opacity-100",
          )}
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-white/80 text-ink-900">
            <Play className="size-7 fill-current" />
          </span>
        </span>
      </span>

      <span className="flex flex-1 flex-col px-6 py-6">
        <h3 className="text-[1.35rem] font-semibold tracking-[-0.03em] transition-colors duration-500">
          {title}
        </h3>
        <p
          className={cn(
            "mt-3 flex-1 text-sm leading-relaxed transition-colors duration-500",
            "text-white/65 group-hover:text-ink-800/80",
            active && "text-ink-800/80",
          )}
        >
          {summary}
        </p>
        <span
          className={cn(
            "mt-6 inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-500",
            "text-accent group-hover:text-ink-900",
            active && "text-ink-900",
          )}
        >
          {cta}
          <ArrowRight className="size-4 transition-transform duration-500 ease-out group-hover:translate-x-1" />
        </span>
      </span>
    </Link>
    </motion.div>
  );
}
