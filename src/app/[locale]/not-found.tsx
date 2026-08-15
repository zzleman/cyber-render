import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-5 text-center">
      <div>
        <p className="font-mono text-sm text-muted">404</p>
        <h1 className="section-title mt-4">{t("title")}</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
          {t("text")}
        </p>
        <ButtonLink href="/" size="lg" className="mt-9">
          <ArrowLeft className="size-4" />
          {t("cta")}
        </ButtonLink>
      </div>
    </div>
  );
}
