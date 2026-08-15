"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, MessageCircle, Search } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/data/site";
import { anchors } from "@/lib/nav";
import { cn } from "@/lib/utils";

const categoryIds = [
  "general",
  "render",
  "systems",
  "files",
  "price",
  "support",
] as const;

type CategoryId = (typeof categoryIds)[number];
type Item = { q: string; a: string };

export function Faq({ withHeading = true }: { withHeading?: boolean }) {
  const t = useTranslations("faq");
  const tc = useTranslations("common");
  const [active, setActive] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const grouped = useMemo(
    () =>
      categoryIds.map((id) => ({
        id,
        label: t(`categories.${id}`),
        items: t.raw(`items.${id}`) as Item[],
      })),
    [t],
  );

  const results = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return grouped
      .filter((group) => active === "all" || group.id === active)
      .map((group) => ({
        ...group,
        items: needle
          ? group.items.filter(
              (item) =>
                item.q.toLocaleLowerCase().includes(needle) ||
                item.a.toLocaleLowerCase().includes(needle),
            )
          : group.items,
      }))
      .filter((group) => group.items.length > 0);
  }, [grouped, active, query]);

  return (
    <section id={anchors.faq} className={
        (withHeading ? "section-sm" : "section-flush") +
        " border-b border-line surface-deep"
      }>
      <div className="container-page">
        {withHeading ? (
          <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        ) : null}

        <div className="mt-12 grid gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="flex flex-col gap-7 lg:sticky lg:top-28 lg:col-span-3 lg:self-start">
            <div className="relative border-b border-line">
              <Search className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("searchPlaceholder")}
                aria-label={t("searchPlaceholder")}
                className="h-11 w-full bg-transparent pl-7 text-sm text-heading placeholder:text-muted focus:outline-none"
              />
            </div>

            <nav className="flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:items-start lg:gap-0">
              <CategoryButton
                active={active === "all"}
                onClick={() => setActive("all")}
              >
                {tc("cta.all")}
              </CategoryButton>
              {grouped.map((group) => (
                <CategoryButton
                  key={group.id}
                  active={active === group.id}
                  onClick={() => setActive(group.id)}
                >
                  {group.label}
                </CategoryButton>
              ))}
            </nav>

            <ButtonLink
              href={site.whatsapp}
              external
              variant="outline"
              size="sm"
              className="hidden self-start lg:inline-flex"
            >
              <MessageCircle className="size-4" />
              {tc("cta.whatsapp")}
            </ButtonLink>
          </div>

          <div className="flex flex-col gap-12 lg:col-span-8 lg:col-start-5">
            {results.length === 0 ? (
              <p className="border-t border-line pt-8 text-sm text-muted">
                {t("noResults")}
              </p>
            ) : (
              results.map((group) => (
                <div key={group.id}>
                  {active === "all" ? (
                    <h3 className="label mb-3">{group.label}</h3>
                  ) : null}

                  <div>
                    {group.items.map((item, index) => {
                      const id = `${group.id}-${index}`;
                      const isOpen = open === id;
                      return (
                        <div
                          key={id}
                          className={cn(
                            "border-t border-line transition-colors",
                            isOpen && "border-t-line-strong",
                          )}
                        >
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setOpen(isOpen ? null : id)}
                            className="group flex w-full items-baseline justify-between gap-6 py-4.5 text-left"
                          >
                            <span
                              className={cn(
                                "text-[0.9375rem] transition-colors group-hover:text-accent",
                                isOpen ? "text-heading" : "text-body",
                              )}
                            >
                              {item.q}
                            </span>
                            <ChevronDown
                              className={cn(
                                "size-4 shrink-0 translate-y-1 text-muted transition-all duration-300 group-hover:text-accent",
                                isOpen && "rotate-180 text-accent",
                              )}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen ? (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{
                                  duration: 0.3,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="overflow-hidden"
                              >
                                <p className="max-w-2xl pb-5 text-sm leading-relaxed text-muted">
                                  {item.a}
                                </p>
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "relative text-sm transition-colors lg:w-full lg:border-t lg:border-line lg:py-2.5 lg:pl-3 lg:text-left",
        active
          ? "text-heading lg:before:absolute lg:before:left-0 lg:before:top-1/2 lg:before:h-3.5 lg:before:w-0.5 lg:before:-translate-y-1/2 lg:before:bg-accent"
          : "text-muted hover:text-heading",
      )}
    >
      {children}
    </button>
  );
}
