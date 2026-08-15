import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Quiet section label. No LED, no trailing rule, no tracked mono.
 * Most sections should not use this at all.
 */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("text-sm text-muted", className)}>{children}</span>
  );
}

/**
 * Section opener: Inter title, optional short lede underneath.
 * Eyebrows are opt-in and off by default.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      {eyebrow ? <Eyebrow className="mb-3">{eyebrow}</Eyebrow> : null}

      <Tag className={Tag === "h1" ? "display-1" : "section-title"}>
        {title}
      </Tag>

      {subtitle ? (
        <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
