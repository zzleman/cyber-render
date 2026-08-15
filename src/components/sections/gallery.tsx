import Image from "next/image";
import { useTranslations } from "next-intl";
import { AlertTriangle } from "lucide-react";
import { gallery, galleryIsPlaceholder } from "@/data/gallery";
import { Reveal } from "@/components/ui/reveal";

const frames = [
  { span: "sm:col-span-2 lg:col-span-3", ratio: "aspect-[16/10]" },
  { span: "sm:col-span-2 lg:col-span-3", ratio: "aspect-[16/10]" },
  { span: "lg:col-span-2", ratio: "aspect-[4/3]" },
  { span: "lg:col-span-2", ratio: "aspect-[4/3]" },
  { span: "lg:col-span-2", ratio: "aspect-[4/3]" },
  { span: "sm:col-span-2 lg:col-span-6", ratio: "aspect-[16/9] lg:aspect-[24/9]" },
];

export function Gallery() {
  const t = useTranslations("gallery");

  return (
    <section className="border-b border-line surface-deep">
      <div className="container-page flex items-baseline justify-between gap-6 py-6 md:py-8">
        <p className="text-sm text-muted">{t("title")}</p>
        <p className="hidden max-w-xs text-right text-xs leading-relaxed text-muted sm:block">
          {t("subtitle")}
        </p>
      </div>

      <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-6">
        {gallery.map((item, index) => {
          const frame = frames[index] ?? frames[2];
          return (
            <Reveal key={item.src} className={frame.span}>
              <figure
                className={`group relative overflow-hidden bg-surface-2 ${frame.ratio}`}
              >
                <Image
                  src={item.src}
                  alt=""
                  width={item.width}
                  height={item.height}
                  loading={index < 2 ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                  className="h-full w-full object-cover saturate-[0.92] transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                />
                {item.author ? (
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 text-xs text-white">
                    {item.author}
                  </figcaption>
                ) : null}
              </figure>
            </Reveal>
          );
        })}
      </div>

      {galleryIsPlaceholder ? (
        <div className="container-page">
          <p className="mt-5 mb-6 flex items-start gap-2.5 text-xs leading-relaxed text-muted">
            <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-flame-500" />
            {t("placeholderNote")}
          </p>
        </div>
      ) : null}
    </section>
  );
}
