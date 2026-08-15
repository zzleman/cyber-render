import Image from "next/image";
import { useTranslations } from "next-intl";
import { services, type Service } from "@/data/services";
import { Link } from "@/i18n/navigation";
import { anchors } from "@/lib/nav";

const featured = services.slice(0, 2);
const rest = services.slice(2);

export function Services({ withHeading = true }: { withHeading?: boolean }) {
  const t = useTranslations("services");

  return (
    <section
      id={anchors.services}
      className={
        (withHeading ? "section" : "section-flush") +
        " border-b border-line surface-deep"
      }
    >
      <div className="container-page">
        {withHeading ? (
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="section-title max-w-md">{t("title")}</h2>
            <p className="max-w-sm text-[0.9375rem] leading-relaxed text-muted">
              {t("subtitle")}
            </p>
          </div>
        ) : null}

        <div
          className={
            (withHeading ? "mt-12 " : "") +
            "grid border-t border-line md:grid-cols-2"
          }
        >
          {featured.map((service) => (
            <FeaturedService key={service.id} service={service} />
          ))}
        </div>

        <div className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((service) => (
            <CompactService key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedService({ service }: { service: Service }) {
  const t = useTranslations("services");

  return (
    <Link
      href={service.href}
      className="group relative flex flex-col border-b border-line py-10 md:border-b-0 md:px-8 md:py-12 md:first:pl-0 md:[&:not(:first-child)]:border-l"
    >
      <div className="flex items-start justify-between gap-6">
        <span className="service-index" aria-hidden>
          {service.number}
        </span>
        <span className="service-mark relative size-16 shrink-0 overflow-hidden md:size-[4.5rem]">
          <Image
            src={service.icon}
            alt=""
            fill
            sizes="72px"
            className="object-cover"
          />
        </span>
      </div>

      <h3 className="mt-8 text-[1.5rem] font-semibold tracking-[-0.03em] text-heading md:text-[1.75rem]">
        {t(`items.${service.id}.title`)}
      </h3>
      <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-muted">
        {t(`items.${service.id}.summary`)}
      </p>
      <span className="mt-8 text-sm text-heading transition-colors group-hover:text-accent">
        {t(`items.${service.id}.cta`)}
      </span>
    </Link>
  );
}

function CompactService({ service }: { service: Service }) {
  const t = useTranslations("services");

  return (
    <Link
      href={service.href}
      className="group border-b border-line py-8 sm:px-6 max-lg:odd:pl-0 lg:border-b-0 lg:px-8 lg:py-10 lg:first:pl-0 lg:[&:not(:first-child)]:border-l"
    >
        <span className="service-mark relative mb-5 block size-11 overflow-hidden">
          <Image
            src={service.icon}
            alt=""
            fill
            sizes="44px"
            className="object-cover"
          />
        </span>
      <p className="meta">{service.number}</p>
      <h3 className="display-3 mt-2">{t(`items.${service.id}.title`)}</h3>
      <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted">
        {t(`items.${service.id}.summary`)}
      </p>
      <span className="mt-5 inline-block text-sm text-heading transition-colors group-hover:text-accent">
        {t(`items.${service.id}.cta`)}
      </span>
    </Link>
  );
}
