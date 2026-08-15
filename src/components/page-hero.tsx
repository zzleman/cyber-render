import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line surface-deep">
      <div className="container-page pb-12 pt-14 md:pb-14 md:pt-20">
        {eyebrow ? (
          <p className="text-sm text-muted">{eyebrow}</p>
        ) : null}

        <div className="mt-4 grid gap-x-10 gap-y-5 lg:grid-cols-12">
          <h1 className="section-title text-[1.75rem] md:text-[2.25rem] lg:col-span-8">
            {title}
          </h1>
          {lead ? (
            <p className="max-w-md text-[0.9375rem] leading-relaxed text-muted lg:col-span-4 lg:col-start-9 lg:self-end">
              {lead}
            </p>
          ) : null}
        </div>

        {children}
      </div>
    </section>
  );
}
