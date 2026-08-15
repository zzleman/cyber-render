"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { mainNav } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";
import { ButtonLink } from "@/components/ui/button";

export function Header() {
  const t = useTranslations("nav");
  const tc = useTranslations("common.cta");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const overFilm = pathname === "/" && !scrolled && !open;

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open
          ? "border-line bg-canvas/85 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-8">
        <Logo onDark={overFilm} />

        {/*
         * The nav marks its current page with a rule under the label rather
         * than a pill or a colour change — same vocabulary as the section
         * rules running down the page.
         */}
        <nav className="hidden items-center gap-7 lg:flex">
          {mainNav.map((item) => {
            const active = !item.href.includes("#") && pathname === item.href;
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-1 text-[0.8125rem] tracking-[-0.005em] transition-colors",
                  overFilm
                    ? active
                      ? "text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-white"
                      : "text-white/70 hover:text-white"
                    : active
                      ? "text-heading after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-heading"
                      : "text-body hover:text-heading",
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <div className="hidden items-center gap-1 sm:flex">
            <LanguageSwitcher
              className={
                overFilm
                  ? "border-white/25 text-white hover:border-white/50 hover:text-white"
                  : undefined
              }
            />
            <ThemeToggle
              className={
                overFilm
                  ? "border-white/25 text-white hover:border-white/50 hover:text-white"
                  : undefined
              }
            />
          </div>

          <span
            aria-hidden
            className="mx-2 hidden h-5 w-px bg-line xl:block"
          />

          <ButtonLink
            href="/contact"
            size="sm"
            className="ml-1.5 hidden md:inline-flex"
          >
            {tc("start")}
          </ButtonLink>

          <button
            type="button"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className={cn(
              "ml-1 inline-flex size-10 items-center justify-center rounded-btn border text-heading transition-colors lg:hidden",
              overFilm
                ? "border-white/25 text-white hover:border-white/50"
                : "border-line hover:border-line-strong",
            )}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
    </header>

      <div
        className={cn(
          "fixed inset-x-0 bottom-0 top-18 z-40 overflow-y-auto border-t border-line bg-canvas px-5 pb-10 pt-2 transition-all duration-200 lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none invisible -translate-y-1 opacity-0",
        )}
        aria-hidden={!open}
      >
        <nav className="flex flex-col">
          {mainNav.map((item, index) => (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between border-b border-line py-4 text-xl font-semibold tracking-[-0.025em] text-heading"
            >
              {t(item.key)}
              <span className="meta">
                {String(index + 1).padStart(2, "0")}
              </span>
            </Link>
          ))}
        </nav>

        <div className="mt-8 flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>

        <ButtonLink
          href="/contact"
          size="lg"
          className="mt-6 w-full"
          onClick={() => setOpen(false)}
        >
          {tc("start")}
        </ButtonLink>
      </div>
    </>
  );
}
