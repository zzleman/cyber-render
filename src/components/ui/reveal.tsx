import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Scroll-linked fade-up. Implemented with CSS scroll-driven animations rather
 * than an IntersectionObserver so the content is never left invisible when the
 * observer misses an element (fast scrolling, anchor jumps, no JS).
 */
export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("reveal", className)}>{children}</div>;
}
