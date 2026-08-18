import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { stepIds } from "@/data/services";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, RevealItem, RevealList } from "@/components/ui/reveal";
import { anchors } from "@/lib/nav";

export function Steps() {
  const t = useTranslations("steps");

  return (
    <section
      id={anchors.how}
      className="section overflow-hidden border-b border-line surface-deep"
    >
      <div className="container-page">
        <Reveal className="text-center">
          <p className="slash-kicker">{t("eyebrow")}</p>
          <h2 className="section-title mx-auto mt-4 max-w-xl">{t("title")}</h2>
          <ButtonLink href="/contact" className="mt-8">
            {t("cta")}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </ButtonLink>
        </Reveal>

        <RevealList className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          <span
            aria-hidden
            className="absolute top-10 right-[10%] left-[10%] hidden h-px bg-line md:block"
          />
          {stepIds.map((id, index) => (
            <RevealItem key={id} className="relative text-center">
              {index < stepIds.length - 1 ? (
                <ArrowRight
                  aria-hidden
                  className="absolute top-8 -right-5 z-10 hidden size-8 text-accent md:block"
                />
              ) : null}
              <span className="relative z-10 bg-canvas px-3">
                <span className="figure-outline" aria-hidden>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <h3 className="mt-5 text-[1.35rem] font-semibold tracking-[-0.03em] text-heading">
                {t(`items.${id}.title`)}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">
                {t(`items.${id}.text`)}
              </p>
            </RevealItem>
          ))}
        </RevealList>
      </div>
    </section>
  );
}
