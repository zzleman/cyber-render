import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Star } from "lucide-react";
import {
  testimonials,
  type TestimonialId,
} from "@/data/testimonials";
import { Reveal, RevealItem, RevealList } from "@/components/ui/reveal";
import { anchors } from "@/lib/nav";
import { cn } from "@/lib/utils";

type ItemCopy = {
  role: string;
  project: string;
  quote: string;
};

export async function Testimonials() {
  const t = await getTranslations("testimonials");
  const items = t.raw("items") as Record<TestimonialId, ItemCopy>;

  return (
    <section
      id={anchors.testimonials}
      className="section border-b border-line surface-raised"
    >
      <div className="container-page">
        <Reveal className="text-center">
          <p className="slash-kicker">{t("eyebrow")}</p>
          <h2 className="section-title mx-auto mt-4 max-w-xl">{t("title")}</h2>
          <span
            aria-hidden
            className="mx-auto mt-5 block h-1 w-14 bg-heading"
          />
          <p className="mt-4 text-sm text-muted">{t("mockNote")}</p>
        </Reveal>

        <RevealList className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {testimonials.map((item, index) => {
            const copy = items[item.id];
            return (
              <RevealItem
                key={item.id}
                className={cn(index % 2 === 1 ? "lg:mt-12" : "lg:-mt-2")}
              >
                <div className="flex items-center gap-3">
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-surface-2 ring-4 ring-canvas">
                    <Image
                      src={item.photo}
                      alt={item.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold tracking-[0.04em] text-heading uppercase">
                      {item.name}
                    </h3>
                    <p className="text-[0.6875rem] tracking-[0.08em] text-muted uppercase">
                      {copy.role}
                    </p>
                  </div>
                </div>
                <blockquote className="relative mt-5 bg-surface-2 px-5 pt-8 pb-5">
                  <span
                    aria-hidden
                    className="absolute -top-2 left-8 border-x-8 border-b-8 border-x-transparent border-b-surface-2"
                  />
                  <span
                    aria-hidden
                    className="absolute top-3 left-4 text-3xl leading-none text-muted"
                  >
                    “
                  </span>
                  <p className="text-[0.9375rem] leading-relaxed text-body">
                    {copy.quote}
                  </p>
                  <p className="meta mt-4">{copy.project}</p>
                  <span className="mt-4 flex gap-0.5 text-flame-500">
                    {Array.from({ length: 5 }).map((_, star) => (
                      <Star
                        key={star}
                        className="size-3.5 fill-current"
                        aria-hidden
                      />
                    ))}
                  </span>
                </blockquote>
              </RevealItem>
            );
          })}
        </RevealList>
      </div>
    </section>
  );
}
