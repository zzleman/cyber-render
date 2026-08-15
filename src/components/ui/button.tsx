import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

/*
 * Buttons are squared off to match the brand marks. Only `primary` is loud;
 * everything else is drawn with a hairline, so a section can carry several
 * actions without three of them competing for the same attention.
 */
const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-btn font-medium tracking-[-0.01em] transition-[background-color,border-color,color,transform] duration-150 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) disabled:pointer-events-none disabled:opacity-40";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-contrast hover:bg-mint-200",
  secondary:
    "border border-line-strong bg-surface-2 text-heading hover:border-accent",
  outline:
    "border border-line-strong text-heading hover:border-accent hover:bg-(--hover)",
  ghost: "text-body hover:text-heading hover:bg-(--hover)",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-[0.8125rem]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.9375rem]",
};

type SharedProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: SharedProps & ComponentProps<"button">) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  href,
  external,
  ...props
}: SharedProps & {
  href: string;
  external?: boolean;
} & Omit<ComponentProps<"a">, "href">) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (external || href.startsWith("http") || href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        {...(external || href.startsWith("http")
          ? { target: "_blank", rel: "noreferrer" }
          : {})}
        {...props}
      />
    );
  }

  return <Link href={href} className={classes} {...props} />;
}

/**
 * Quiet inline action — a text link with a rule that draws in underneath it.
 * Used where a filled button would over-weight the row it sits in.
 */
export function ActionLink({
  href,
  className,
  children,
  external,
  ...props
}: {
  href: string;
  className?: string;
  children: ReactNode;
  external?: boolean;
} & Omit<ComponentProps<"a">, "href">) {
  const classes = cn(
    "group inline-flex items-center gap-1.5 text-sm text-heading transition-colors hover:text-accent",
    className,
  );

  const inner = (
    <span className="link-rule inline-flex items-center gap-1.5">
      {children}
    </span>
  );

  if (external || href.startsWith("http") || href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        {...props}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {inner}
    </Link>
  );
}
