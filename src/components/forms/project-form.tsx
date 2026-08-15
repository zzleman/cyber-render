"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Check, MessageCircle, RotateCcw } from "lucide-react";
import { plans } from "@/data/plans";
import { site } from "@/data/site";
import { Button, ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProjectForm({ defaultPlan }: { defaultPlan?: string }) {
  const t = useTranslations("contact.form");
  const [waLink, setWaLink] = useState<string | null>(null);

  const schema = z.object({
    name: z.string().trim().min(2, t("errors.name")),
    contact: z.string().trim().min(5, t("errors.contact")),
    software: z.string().trim().optional(),
    plan: z.string().optional(),
    message: z.string().trim().min(10, t("errors.message")),
  });

  type Values = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { plan: defaultPlan ?? "" },
  });

  const onSubmit = (values: Values) => {
    const lines = [
      `${t("title")} — ${site.name}`,
      "",
      `${t("name")}: ${values.name}`,
      `${t("contact")}: ${values.contact}`,
      values.software ? `${t("software")}: ${values.software}` : null,
      values.plan ? `${t("plan")}: ${values.plan}` : null,
      "",
      `${t("message")}: ${values.message}`,
    ].filter(Boolean);

    const link = `${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    setWaLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  if (waLink) {
    return (
      <div className="flex flex-col items-start gap-5 border-t-2 border-t-accent bg-surface-2/60 p-7 md:p-8">
        <span className="inline-flex size-9 items-center justify-center rounded-btn border border-line text-accent">
          <Check className="size-5" strokeWidth={2.5} />
        </span>
        <div>
          <h3 className="display-3">{t("successTitle")}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {t("successText")}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={waLink} external>
            <MessageCircle className="size-4" />
            {t("openWhatsapp")}
          </ButtonLink>
          <Button
            variant="outline"
            onClick={() => {
              setWaLink(null);
              reset();
            }}
          >
            <RotateCcw className="size-4" />
            {t("reset")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border-t-2 border-t-line-strong bg-surface-2/50 p-6 md:p-8"
    >
      <h3 className="label">{t("title")}</h3>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field label={t("name")} error={errors.name?.message}>
          <input
            {...register("name")}
            placeholder={t("namePlaceholder")}
            className={inputClass(!!errors.name)}
            autoComplete="name"
          />
        </Field>

        <Field label={t("contact")} error={errors.contact?.message}>
          <input
            {...register("contact")}
            placeholder={t("contactPlaceholder")}
            className={inputClass(!!errors.contact)}
            autoComplete="tel"
          />
        </Field>

        <Field label={t("software")}>
          <input
            {...register("software")}
            placeholder={t("softwarePlaceholder")}
            className={inputClass(false)}
          />
        </Field>

        <Field label={t("plan")}>
          <select {...register("plan")} className={inputClass(false)}>
            <option value="">{t("planAny")}</option>
            {plans.map((plan) => (
              <option key={plan.slug} value={plan.name}>
                {plan.name}
              </option>
            ))}
          </select>
        </Field>

        <div className="sm:col-span-2">
          <Field label={t("message")} error={errors.message?.message}>
            <textarea
              {...register("message")}
              rows={5}
              placeholder={t("messagePlaceholder")}
              className={cn(inputClass(!!errors.message), "h-auto resize-y py-3")}
            />
          </Field>
        </div>
      </div>

      <Button type="submit" size="lg" className="mt-8 w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? t("submitting") : t("submit")}
        <ArrowUpRight className="size-4" />
      </Button>
    </form>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "h-11 w-full rounded-btn border bg-canvas px-3.5 text-sm text-heading transition-colors placeholder:text-muted focus:outline-none",
    hasError
      ? "border-flame-500"
      : "border-line hover:border-line-strong focus:border-accent",
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="label text-[0.625rem]">{label}</span>
      {children}
      {error ? <span className="text-xs text-flame-500">{error}</span> : null}
    </label>
  );
}
