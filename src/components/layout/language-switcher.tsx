"use client";

import { useState, useRef, useEffect, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, Globe } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { locales, localeNames, localeShort, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const select = (next: Locale) => {
    setOpen(false);
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-label={t("language")}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((value) => !value)}
        disabled={pending}
        className={cn(
          "inline-flex h-9 items-center gap-1.5 rounded-btn border border-line px-2.5 font-mono text-xs font-medium uppercase text-body transition-colors hover:border-line-strong hover:text-heading",
          className,
        )}
      >
        <Globe className="size-4" />
        {localeShort[locale]}
      </button>

      {open ? (
        <div
          role="listbox"
          className="absolute right-0 top-11 z-50 w-44 overflow-hidden rounded-card border border-line bg-surface p-1 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)]"
        >
          {locales.map((item) => (
            <button
              key={item}
              type="button"
              role="option"
              aria-selected={item === locale}
              onClick={() => select(item)}
              className={cn(
                "flex w-full items-center justify-between rounded-btn px-3 py-2 text-left text-sm transition-colors hover:bg-surface-2",
                item === locale ? "text-heading" : "text-body",
              )}
            >
              <span>{localeNames[item]}</span>
              {item === locale ? (
                <Check className="size-4 text-accent" />
              ) : (
                <span className="font-mono text-xs text-muted">
                  {localeShort[item]}
                </span>
              )}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
