import Image from "next/image";
import { getTranslations } from "next-intl/server";
import {
  testimonials,
  type TestimonialId,
} from "@/data/testimonials";
import { anchors } from "@/lib/nav";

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
        <h2 className="section-title max-w-xl">{t("title")}</h2>
        <p className="mt-3 text-sm text-muted">{t("mockNote")}</p>

        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {testimonials.map((item) => {
            const copy = items[item.id];
            return (
              <li key={item.id}>
                <div className="relative aspect-[4/5] overflow-hidden bg-surface-2">
                  <Image
                    src={item.photo}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <p className="meta mt-5">{copy.project}</p>
                <h3 className="display-3 mt-2">{item.name}</h3>
                <p className="mt-1 text-sm text-muted">{copy.role}</p>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-body">
                  {copy.quote}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
