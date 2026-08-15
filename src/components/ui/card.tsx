import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-card border border-line bg-surface p-6 transition-colors duration-150",
        className,
      )}
      {...props}
    />
  );
}

export function Badge({
  tone = "mint",
  className,
  ...props
}: ComponentProps<"span"> & { tone?: "mint" | "flame" | "neutral" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[3px] px-1.5 py-0.5 font-mono text-[0.625rem] font-medium uppercase tracking-[0.08em]",
        tone === "mint" &&
          "bg-mint-700/15 text-mint-700 dark:bg-mint-300/10 dark:text-mint-300",
        tone === "flame" &&
          "bg-flame-500/10 text-flame-600 dark:text-flame-400",
        tone === "neutral" && "bg-surface-2 text-muted",
        className,
      )}
      {...props}
    />
  );
}

export function Chip({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[3px] border border-line bg-surface-2 px-2 py-0.5 font-mono text-[0.6875rem] text-muted",
        className,
      )}
      {...props}
    />
  );
}
