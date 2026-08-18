import { anchors } from "@/lib/nav";

export type BeforeAfterCopy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  yourPc: string;
  cyberRender: string;
  pendingNote: string;
};

export function BeforeAfterBoard({ copy }: { copy: BeforeAfterCopy }) {
  return (
    <section
      id={anchors.beforeAfter}
      className="section border-b border-line surface-deep"
    >
      <div className="container-page">
        <p className="meta">{copy.eyebrow}</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="section-title max-w-xl lg:col-span-7">{copy.title}</h2>
          <p className="max-w-sm text-sm leading-relaxed text-muted lg:col-span-5 lg:col-start-8">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-12 grid border-t border-line md:grid-cols-2">
          <article className="py-10 md:pr-10">
            <p className="meta">{copy.yourPc}</p>
            <p className="figure-lg mt-6">—</p>
          </article>
          <article className="border-t border-line py-10 md:border-t-0 md:border-l md:pl-10">
            <p className="meta">{copy.cyberRender}</p>
            <p className="figure-lg mt-6">—</p>
          </article>
        </div>

        <p className="mt-8 max-w-2xl text-xs leading-relaxed text-muted">
          {copy.pendingNote}
        </p>
      </div>
    </section>
  );
}
