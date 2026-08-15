"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Info } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { saveDemoUser } from "@/lib/demo-session";

export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const t = useTranslations("auth");
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const ns = mode === "sign-in" ? "signIn" : "signUp";

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);

    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "");
    const name =
      String(data.get("name") ?? "") || email.split("@")[0] || "Artist";

    saveDemoUser({ name, email });
    router.push("/dashboard");
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-8 flex justify-center">
        <Logo />
      </div>

      <div className="border-t-2 border-t-line-strong bg-surface-2/50 p-7 md:p-9">
        <h1 className="section-title">
          {t(`${ns}.title`)}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {t(`${ns}.subtitle`)}
        </p>

        <form onSubmit={onSubmit} className="mt-7 flex flex-col gap-5">
          {mode === "sign-up" ? (
            <FormField label={t("signUp.name")}>
              <input
                name="name"
                required
                autoComplete="name"
                className={inputClass}
              />
            </FormField>
          ) : null}

          <FormField label={t("signIn.email")}>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              className={inputClass}
            />
          </FormField>

          <FormField label={t("signIn.password")}>
            <input
              name="password"
              type="password"
              required
              minLength={6}
              autoComplete={
                mode === "sign-in" ? "current-password" : "new-password"
              }
              className={inputClass}
            />
          </FormField>

          <Button type="submit" size="lg" className="mt-1 w-full" disabled={pending}>
            {t(`${ns}.submit`)}
            <ArrowRight className="size-4" />
          </Button>
        </form>

        <p className="mt-6 flex items-start gap-2 border-l-2 border-l-accent bg-(--hover) py-2.5 pl-3 pr-2 text-xs leading-relaxed text-muted">
          <Info className="mt-0.5 size-3.5 shrink-0 text-accent" />
          {t("demoNotice")}
          {mode === "sign-in" ? ` ${t("signIn.demoHint")}` : null}
        </p>

        <p className="mt-6 text-center text-sm text-muted">
          {mode === "sign-in" ? (
            <>
              {t("signIn.noAccount")}{" "}
              <Link
                href="/sign-up"
                className="link-rule font-medium text-accent"
              >
                {t("signIn.register")}
              </Link>
            </>
          ) : (
            <>
              {t("signUp.hasAccount")}{" "}
              <Link
                href="/sign-in"
                className="link-rule font-medium text-accent"
              >
                {t("signUp.signIn")}
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

const inputClass =
  "h-11 w-full rounded-btn border border-line bg-canvas px-3.5 text-sm text-heading transition-colors placeholder:text-muted hover:border-line-strong focus:border-accent focus:outline-none";

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="label text-[0.625rem]">{label}</span>
      {children}
    </label>
  );
}
