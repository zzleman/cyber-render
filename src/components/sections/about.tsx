import { useTranslations } from "next-intl";
import { Gauge, Timer, Wallet } from "lucide-react";
import { anchors } from "@/lib/nav";
import { Reveal, RevealItem, RevealList } from "@/components/ui/reveal";

type Benefit = { title: string; text: string };

const icons = [Gauge, Timer, Wallet];

export function About() {
  const t = useTranslations("about");
  const benefits = t.raw("benefits") as Benefit[];

  return (
    <section
      id={anchors.about}
      className="border-b border-line surface-deep pt-14 pb-20 md:pt-20 md:pb-28"
    >
      <div className="container-page text-center">
        <Reveal>
          <p className="slash-kicker">{t("eyebrow")}</p>
          <h2 className="about-title mx-auto mt-4 max-w-3xl">
            {t.rich("title", {
              accent: (chunks) => (
                <span className="section-title-accent">{chunks}</span>
              ),
            })}
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
            {t("text")}
          </p>
        </Reveal>

        <RevealList className="relative mx-auto mt-16 grid max-w-5xl gap-10 sm:grid-cols-3 sm:gap-0">
          <span
            aria-hidden
            className="absolute top-10 right-[12%] left-[12%] hidden h-px bg-line sm:block"
          />
          {benefits.map((benefit, index) => {
            const Icon = icons[index] ?? Gauge;
            return (
              <RevealItem key={benefit.title} className="relative px-4 text-center">
                <span className="relative z-10 mx-auto flex size-20 items-center justify-center rounded-full bg-accent text-accent-contrast">
                  <Icon className="size-8" strokeWidth={1.6} />
                  <span className="absolute -top-0.5 -right-0.5 flex size-7 items-center justify-center rounded-full bg-heading text-[0.6875rem] font-semibold text-canvas">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
                <h3 className="mt-6 text-[1.2rem] font-semibold tracking-[-0.025em] text-heading md:text-[1.35rem]">
                  {benefit.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">
                  {benefit.text}
                </p>
              </RevealItem>
            );
          })}
        </RevealList>
      </div>
    </section>
  );
}
