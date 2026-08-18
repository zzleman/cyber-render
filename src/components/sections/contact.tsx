import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  BehanceIcon,
  FacebookIcon,
  InstagramIcon,
  WhatsappIcon,
} from "@/components/ui/social-icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ProjectForm } from "@/components/forms/project-form";
import { site } from "@/data/site";
import { anchors } from "@/lib/nav";

export function Contact({ withHeading = true }: { withHeading?: boolean }) {
  const t = useTranslations("contact");

  return (
    <section
      id={anchors.contact}
      className={
        (withHeading ? "section-lg" : "section-flush") + " surface-deep"
      }
    >
      <div className="container-page grid gap-x-12 gap-y-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5" variant="left">
          {withHeading ? (
            <SectionHeading title={t("title")} subtitle={t("subtitle")} />
          ) : null}

          <span className="service-mark relative mt-8 block size-14 overflow-hidden">
            <Image
              src="/brand/icons/location.png"
              alt=""
              fill
              sizes="56px"
              className="object-cover"
            />
          </span>

          <div className="mt-8">
            <InfoRow
              label={t("phone")}
              value={site.phone}
              href={`tel:${site.phoneHref}`}
            />
            <InfoRow
              label={t("email")}
              value={site.email}
              href={`mailto:${site.email}`}
            />
            <InfoRow
              label={t("address")}
              value={t("addressValue")}
              href={site.addressMap}
              external
            />
            <InfoRow label={t("hours")} value={t("hoursValue")} />
          </div>

          <p className="mt-8 text-sm text-muted">{t("social")}</p>
          <div className="mt-3 flex items-center gap-2">
            <Social href={site.social.instagram} label="Instagram">
              <InstagramIcon className="size-4" />
            </Social>
            <Social href={site.social.behance} label="Behance">
              <BehanceIcon className="size-4" />
            </Social>
            <Social href={site.social.facebook} label="Facebook">
              <FacebookIcon className="size-4" />
            </Social>
            <Social href={site.whatsapp} label="WhatsApp">
              <WhatsappIcon className="size-4" />
            </Social>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7" variant="right">
          <ProjectForm />
        </Reveal>
      </div>
    </section>
  );
}

function InfoRow({
  label,
  value,
  href,
  external,
}: {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <>
      <span className="text-xs text-muted">{label}</span>
      <span className="text-[0.9375rem] text-heading">{value}</span>
    </>
  );

  const className = "flex flex-col gap-1 border-b border-line py-3.5";

  if (!href) return <div className={className}>{content}</div>;

  return (
    <a
      href={href}
      className={`${className} hover:[&_span:last-child]:text-accent`}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {content}
    </a>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex size-9 items-center justify-center border border-line text-body transition-colors hover:border-line-strong hover:text-heading"
    >
      {children}
    </a>
  );
}
