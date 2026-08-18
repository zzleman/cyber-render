import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { RevealIntro, RevealChild } from "@/components/ui/reveal";
import { anchors } from "@/lib/nav";

const statKeys = ["machines", "threads", "ram", "price"] as const;

export function Hero() {
  const t = useTranslations("hero");
  const tc = useTranslations("common");
  const ticker = t.raw("ticker") as string[];

  return (
    <section className="hero-film">
      <Image
        src="/hero/hero-poster.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="hero-film-poster"
      />
      <video
        className="hero-film-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/hero/hero-poster.jpg"
        aria-hidden
      >
        <source src="/hero/hero-video.mp4" type="video/mp4" />
      </video>
      <div className="hero-film-shade" aria-hidden />

      <div className="relative z-10 flex min-h-svh flex-col">
        <RevealIntro className="flex flex-1 flex-col">
        <div className="container-page flex flex-1 flex-col items-center justify-center px-5 py-28 text-center">
          <RevealChild>
            <p className="text-sm tracking-[0.14em] text-white/70 uppercase">
              {t("eyebrow")}
            </p>
          </RevealChild>

          <RevealChild>
            <h1 className="display-1 mt-5 max-w-4xl text-white">
              {t("titleTop")}
              <br />
              {t("titleAccent")}
            </h1>
          </RevealChild>

          <RevealChild>
            <p className="lede mx-auto mt-6 max-w-2xl text-white/85">
              {t("subtitle")}
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/65">
              {t("slogan")}
            </p>
          </RevealChild>

          <RevealChild>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/contact" size="lg">
                {tc("cta.start")}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink
                href={`#${anchors.pricing}`}
                size="lg"
                variant="outline"
                className="border-white/35 text-white hover:border-white hover:bg-white/10"
              >
                {tc("cta.pricing")}
              </ButtonLink>
            </div>
          </RevealChild>

          <RevealChild>
            <p className="meta mt-10 text-white/55">
              {statKeys.map((key, index) => (
                <span key={key}>
                  {index > 0 ? (
                    <span aria-hidden className="mx-2 text-white/25">
                      ·
                    </span>
                  ) : null}
                  <span className="text-white">{t(`stats.${key}.value`)}</span>
                  <span> {t(`stats.${key}.label`)}</span>
                </span>
              ))}
            </p>
          </RevealChild>
        </div>
        </RevealIntro>

        <div className="relative z-10 border-t border-white/10 bg-black/35">
          <div className="container-page">
            <div
              data-lenis-prevent
              className="flex items-center justify-center gap-x-4 gap-y-1.5 overflow-x-auto py-3 max-md:[scrollbar-width:none] md:flex-wrap max-md:[&::-webkit-scrollbar]:hidden"
            >
              {ticker.map((item, index) => (
                <span key={item} className="shrink-0 text-xs text-white/55">
                  {index > 0 ? (
                    <span aria-hidden className="mr-4 text-white/20">
                      /
                    </span>
                  ) : null}
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
