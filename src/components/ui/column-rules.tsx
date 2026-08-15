import { cn } from "@/lib/utils";

/**
 * Page-level hairline columns. Mounted once in the locale layout so the
 * drawing does not restart in every section.
 */
export function ColumnRules({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-0 z-0 hidden overflow-hidden md:block",
        className,
      )}
    >
      <div className="container-page h-full">
        <div className="grid h-full grid-cols-4">
          <span className="border-l border-(--grid-line)" />
          <span className="border-l border-(--grid-line)" />
          <span className="border-l border-(--grid-line)" />
          <span className="border-x border-(--grid-line)" />
        </div>
      </div>
    </div>
  );
}
