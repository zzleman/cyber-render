"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "@/components/providers";
import { useMounted } from "@/lib/use-mounted";

export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("nav");
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={t("theme")}
      title={mounted ? (isDark ? t("themeLight") : t("themeDark")) : t("theme")}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={
        "inline-flex size-9 items-center justify-center rounded-btn border border-line text-body transition-colors hover:border-line-strong hover:text-heading " +
        (className ?? "")
      }
    >
      {mounted ? (
        isDark ? (
          <Sun className="size-4.5" />
        ) : (
          <Moon className="size-4.5" />
        )
      ) : (
        <span className="size-4.5" />
      )}
    </button>
  );
}
