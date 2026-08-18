import { useTranslations } from "next-intl";
import {
  BehanceIcon,
  FacebookIcon,
  InstagramIcon,
  WhatsappIcon,
} from "@/components/ui/social-icons";
import { Link } from "@/i18n/navigation";
import { mainNav } from "@/lib/nav";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { Logo } from "./logo";
import { Reveal } from "@/components/ui/reveal";

export function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const ts = useTranslations("services.items");

  return (
    <footer className="relative overflow-hidden border-t border-line surface-raised">
      <div className="container-page relative py-14 md:py-16">
        {/* A closing statement before the directory. */}
        <Reveal>
          <p className="section-title max-w-3xl">{t("tagline")}</p>
        </Reveal>

        <div className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div className="flex flex-col items-start gap-5">
            <Logo />
            <div className="flex items-center gap-2">
              <SocialLink href={site.social.instagram} label="Instagram">
                <InstagramIcon className="size-4" />
              </SocialLink>
              <SocialLink href={site.social.behance} label="Behance">
                <BehanceIcon className="size-4" />
              </SocialLink>
              <SocialLink href={site.social.facebook} label="Facebook">
                <FacebookIcon className="size-4" />
              </SocialLink>
              <SocialLink href={site.whatsapp} label="WhatsApp">
                <WhatsappIcon className="size-4" />
              </SocialLink>
            </div>
          </div>

          <div>
            <h3 className="label mb-4">{t("navTitle")}</h3>
            <ul className="flex flex-col gap-2">
              {mainNav.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-[0.8125rem] text-body transition-colors hover:text-accent"
                  >
                    {tn(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label mb-4">{t("servicesTitle")}</h3>
            <ul className="flex flex-col gap-2">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/services"
                    className="text-[0.8125rem] text-body transition-colors hover:text-accent"
                  >
                    {ts(`${service.id}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label mb-4">{t("contactTitle")}</h3>
            <ul className="flex flex-col gap-3 text-[0.8125rem]">
              <li>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="text-body transition-colors hover:text-accent"
                >
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-body transition-colors hover:text-accent"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.addressMap}
                  target="_blank"
                  rel="noreferrer"
                  className="text-body transition-colors hover:text-accent"
                >
                  {site.addressLine}
                  <span className="sr-only">, {t("madeIn")}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.name}. {t("rights")}
          </p>
          <p className="label">{t("madeIn")}</p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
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
      className="inline-flex size-9 items-center justify-center rounded-btn border border-line text-body transition-colors hover:border-accent hover:text-accent"
    >
      {children}
    </a>
  );
}
