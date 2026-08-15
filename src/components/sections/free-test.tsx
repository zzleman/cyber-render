import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { anchors } from "@/lib/nav";

export function FreeTest() {
  const t = useTranslations("freeTest");
  const points = t.raw("points") as string[];

  return (
    <section
      id={anchors.freeTest}
      className="section border-b border-line surface-raised"
    >
      <div className="container-page">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="meta">{t("eyebrow")}</p>
            <h2 className="section-title mt-4 max-w-xl">{t("title")}</h2>
            <p className="mt-6 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
              {t("text")}
            </p>
            <ButtonLink href={`#${anchors.beforeAfter}`} size="lg" className="mt-10">
              {t("cta")}
              <ArrowRight className="size-4" />
            </ButtonLink>
          </div>

          <ul className="lg:col-span-4 lg:col-start-9 lg:self-end">
            {points.map((point, index) => (
              <li
                key={point}
                className="flex items-baseline gap-4 border-b border-line py-4 first:border-t"
              >
                <span className="font-mono text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.9375rem] text-heading">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
