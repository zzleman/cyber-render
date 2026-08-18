import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getAllCaseParams, getCaseStudy } from "@/lib/case-studies";
import { PageHero } from "@/components/page-hero";
import { Chip } from "@/components/ui/card";
import { Contact } from "@/components/sections/contact";
import type { Locale } from "@/i18n/routing";

export async function generateStaticParams() {
  return getAllCaseParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const item = await getCaseStudy(locale as Locale, slug);
  if (!item) return {};

  return { title: item.title, description: item.summary };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const item = await getCaseStudy(locale as Locale, slug);
  if (!item) notFound();

  const t = await getTranslations({ locale, namespace: "cases" });
  const tc = await getTranslations({ locale, namespace: "common" });

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={item.title} lead={item.summary}>
        {item.software.length ? (
          <div className="mt-7 flex flex-wrap gap-1.5">
            {item.software.map((name) => (
              <Chip key={name}>{name}</Chip>
            ))}
          </div>
        ) : null}
      </PageHero>

      <section className="section border-b border-line">
        <div className="container-page">
          <article className="prose-case max-w-3xl">
            <MDXRemote source={item.content} />
          </article>
        </div>
      </section>

      <div className="container-page py-10">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-sm text-body transition-colors hover:text-heading"
        >
          <ArrowLeft className="size-4" />
          {tc("cta.back")}
        </Link>
      </div>

      <Contact />
    </>
  );
}
