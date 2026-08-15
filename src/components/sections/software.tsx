import { useTranslations } from "next-intl";
import Image from "next/image";
import { software, softwareCategoryIds, type SoftwareItem } from "@/data/software";
import { SectionHeading } from "@/components/ui/section-heading";
import { anchors } from "@/lib/nav";

export function Software({ withHeading = true }: { withHeading?: boolean }) {
  const t = useTranslations("software");

  const groups = softwareCategoryIds
    .map((category) => ({
      category,
      items: software.filter((item) => item.category === category),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <section
      id={anchors.software}
      className={
        (withHeading ? "section" : "section-flush") +
        " border-b border-line surface-deep"
      }
    >
      <div className="container-page">
        {withHeading ? (
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        ) : null}

        <div
          className={
            (withHeading ? "mt-10 " : "") +
            "grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {groups.map(({ category, items }) => (
            <div key={category} className="border-t border-line pt-5">
              <h3 className="text-sm font-medium text-heading">
                {t(`categories.${category}`)}
                <span className="ml-2 font-normal text-muted">{items.length}</span>
              </h3>

              <ul className="mt-4 flex flex-col gap-2.5">
                {items.map((item) => (
                  <SoftwareRow key={item.name} item={item} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-2xl text-xs leading-relaxed text-muted">
          {t("note")}
        </p>
      </div>
    </section>
  );
}

function SoftwareRow({ item }: { item: SoftwareItem }) {
  const meta = [item.version, item.renderers?.join(" / ")]
    .filter(Boolean)
    .join(" · ");

  return (
    <li className="flex items-center gap-2.5">
      <span className="flex size-7 shrink-0 items-center justify-center bg-[#f4f2ee]">
        {item.icon ? (
          <Image
            src={item.icon}
            alt=""
            width={16}
            height={16}
            unoptimized
            className="size-4"
          />
        ) : (
          <span className="font-mono text-[0.625rem] font-medium text-[#45443e]">
            {item.name.charAt(0)}
          </span>
        )}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm text-heading">{item.name}</span>
        {meta ? (
          <span className="font-mono text-[0.625rem] text-muted">{meta}</span>
        ) : null}
      </span>
    </li>
  );
}
