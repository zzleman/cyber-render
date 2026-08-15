import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { stepIds } from "@/data/services";
import { ButtonLink } from "@/components/ui/button";
import { ProcessCore } from "@/components/visuals/process-core";
import { anchors } from "@/lib/nav";
import { cn } from "@/lib/utils";

const stepPlace = [
  "lg:absolute lg:left-0 lg:top-6 lg:w-64",
  "lg:absolute lg:right-0 lg:top-6 lg:w-64 lg:text-right",
  "lg:absolute lg:bottom-4 lg:left-1/2 lg:w-72 lg:-translate-x-1/2 lg:text-center",
] as const;

export function Steps() {
  const t = useTranslations("steps");

  return (
    <section
      id={anchors.how}
      className="section overflow-hidden border-b border-line surface-deep"
    >
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="section-title max-w-xl">{t("title")}</h2>
          <ButtonLink href="/contact" className="shrink-0 max-md:self-start">
            {t("cta")}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </ButtonLink>
        </div>

        <div className="relative mt-12 lg:mt-16 lg:min-h-[28rem]">
          <div className="mx-auto mb-10 max-w-xs lg:absolute lg:inset-0 lg:mb-0 lg:flex lg:max-w-none lg:items-center lg:justify-center">
            <ProcessCore />
          </div>

          <ol className="relative z-10 flex flex-col gap-8 lg:block lg:h-[28rem]">
            {stepIds.map((id, index) => (
              <li key={id} className={cn(stepPlace[index])}>
                <span className="meta text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="display-3 mt-2">{t(`items.${id}.title`)}</h3>
                <p
                  className={cn(
                    "mt-2 text-sm leading-relaxed text-muted",
                    index === 1 ? "lg:ml-auto" : "",
                    "max-w-xs",
                    index === 2 && "lg:mx-auto",
                  )}
                >
                  {t(`items.${id}.text`)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
