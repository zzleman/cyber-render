import { useTranslations } from "next-intl";
import { advantageIds } from "@/data/services";
import { WireframeGem } from "@/components/visuals/wireframe-gem";
import { Reveal, RevealBlock, RevealChild } from "@/components/ui/reveal";
import { anchors } from "@/lib/nav";
import { cn } from "@/lib/utils";

const place: Record<(typeof advantageIds)[number], string> = {
  faster: "lg:col-span-5",
  resources: "lg:col-span-5 lg:col-start-8 lg:text-right",
  cheaper: "lg:col-span-6 lg:col-start-4 lg:text-center",
  workflow: "lg:col-span-5",
  deadline: "lg:col-span-5 lg:col-start-8 lg:text-right",
};

export function Advantages() {
  const t = useTranslations("advantages");

  return (
    <section
      id={anchors.advantages}
      className="section overflow-hidden border-b border-line surface-raised"
    >
      <div className="container-page">
        <Reveal>
          <p className="slash-kicker">{t("eyebrow")}</p>
          <h2 className="section-title mt-4 max-w-xl">{t("title")}</h2>
        </Reveal>

        <RevealBlock className="relative mt-16 grid gap-y-14 sm:gap-y-16 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24">
          <WireframeGem className="pointer-events-none absolute top-1/2 left-1/2 hidden w-64 -translate-x-1/2 -translate-y-1/2 text-accent opacity-[0.18] lg:block" />

          {advantageIds.map((id) => (
            <RevealChild key={id} className={cn("relative", place[id])}>
              <h3 className="advantage-lead">{t(`items.${id}.title`)}</h3>
              <p
                className={cn(
                  "mt-3 max-w-xs text-[0.9375rem] leading-relaxed text-muted",
                  id === "resources" || id === "deadline"
                    ? "lg:ml-auto"
                    : id === "cheaper"
                      ? "lg:mx-auto"
                      : "",
                )}
              >
                {t(`items.${id}.text`)}
              </p>
            </RevealChild>
          ))}
        </RevealBlock>
      </div>
    </section>
  );
}
