import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  variant = "lockup",
  onDark = false,
}: {
  className?: string;
  variant?: "lockup" | "mark";
  onDark?: boolean;
}) {
  const src =
    variant === "mark" ? "/brand/logo-mark" : "/brand/logo-lockup";
  const ratio = variant === "mark" ? 612 / 277 : 612 / 354;
  const height = variant === "mark" ? 26 : 34;

  return (
    <Link
      href="/"
      aria-label="Cyber Render"
      className={cn(
        "inline-flex shrink-0 items-center transition-opacity hover:opacity-80",
        className,
      )}
    >
      <Image
        src={`${src}-dark.png`}
        alt="Cyber Render"
        width={Math.round(height * ratio)}
        height={height}
        priority
        className={onDark ? "hidden" : "block dark:hidden"}
      />
      <Image
        src={`${src}-mint.png`}
        alt="Cyber Render"
        width={Math.round(height * ratio)}
        height={height}
        priority
        className={onDark ? "block" : "hidden dark:block"}
      />
    </Link>
  );
}
