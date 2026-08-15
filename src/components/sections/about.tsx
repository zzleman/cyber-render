import { useTranslations } from "next-intl";
import { anchors } from "@/lib/nav";

type Benefit = { title: string; text: string };

export function About() {
  const t = useTranslations("about");
  const benefits = t.raw("benefits") as Benefit[];

  return (
    <section
      id={anchors.about}
      className="border-b border-line surface-deep pt-14 pb-20 md:pt-20 md:pb-28"
    >
      <div className="container-page grid items-start gap-14 lg:grid-cols-12 lg:gap-x-16">
        <div className="lg:col-span-7">
          <p className="text-sm text-muted">{t("eyebrow")}</p>
          <h2 className="about-title mt-5 max-w-xl">{t("title")}</h2>
          <p className="mt-8 max-w-md text-[0.9375rem] leading-relaxed text-muted">
            {t("text")}
          </p>
        </div>

        <ul className="relative lg:col-span-5 lg:mt-11">
          <span
            aria-hidden
            className="absolute top-3 bottom-3 left-0 w-px bg-accent/45"
          />
          {benefits.map((benefit, index) => (
            <li
              key={benefit.title}
              className="relative border-b border-line py-6 pl-8 last:border-b-0 last:pb-0 first:pt-0"
            >
              <span
                aria-hidden
                className={
                  "absolute left-[-3.5px] size-[7px] bg-accent " +
                  (index === 0 ? "top-1.5" : "top-8")
                }
              />
              <h3 className="text-[1.2rem] font-semibold tracking-[-0.025em] text-heading md:text-[1.3rem]">
                {benefit.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
                {benefit.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
