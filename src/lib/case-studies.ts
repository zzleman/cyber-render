import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { locales, routing, type Locale } from "@/i18n/routing";

export type CaseStudyMeta = {
  slug: string;
  locale: Locale;
  title: string;
  client?: string;
  summary: string;
  problem?: string;
  software: string[];
  plan?: string;
  renderTime?: string;
  saving?: string;
  before?: string;
  after?: string;
  cover?: string;
  order: number;
};

export type CaseStudy = CaseStudyMeta & { content: string };

const CONTENT_DIR = path.join(process.cwd(), "content", "case-studies");

async function readLocaleDir(locale: Locale) {
  try {
    const files = await fs.readdir(path.join(CONTENT_DIR, locale));
    // Files prefixed with "_" are authoring templates, not published cases.
    return files.filter(
      (file) => file.endsWith(".mdx") && !file.startsWith("_"),
    );
  } catch {
    return [];
  }
}

async function readFileFor(locale: Locale, file: string) {
  const raw = await fs.readFile(path.join(CONTENT_DIR, locale, file), "utf8");
  const { data, content } = matter(raw);

  return {
    slug: file.replace(/\.mdx$/, ""),
    locale,
    title: String(data.title ?? ""),
    client: data.client ? String(data.client) : undefined,
    summary: String(data.summary ?? ""),
    problem: data.problem ? String(data.problem) : undefined,
    software: Array.isArray(data.software) ? data.software.map(String) : [],
    plan: data.plan ? String(data.plan) : undefined,
    renderTime: data.renderTime ? String(data.renderTime) : undefined,
    saving: data.saving ? String(data.saving) : undefined,
    before: data.before ? String(data.before) : undefined,
    after: data.after ? String(data.after) : undefined,
    cover: data.cover ? String(data.cover) : undefined,
    order: Number(data.order ?? 0),
    content,
  } satisfies CaseStudy;
}

/** Falls back to the default locale when a case has not been translated yet. */
export async function getCaseStudies(locale: Locale): Promise<CaseStudy[]> {
  const own = await readLocaleDir(locale);
  const fallback =
    locale === routing.defaultLocale
      ? []
      : await readLocaleDir(routing.defaultLocale);

  const files = new Map<string, Locale>();
  for (const file of fallback) files.set(file, routing.defaultLocale);
  for (const file of own) files.set(file, locale);

  const cases = await Promise.all(
    [...files].map(([file, from]) => readFileFor(from, file)),
  );

  return cases.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

export async function getCaseStudy(locale: Locale, slug: string) {
  const cases = await getCaseStudies(locale);
  return cases.find((item) => item.slug === slug) ?? null;
}

export async function getAllCaseParams() {
  const params: { locale: Locale; slug: string }[] = [];
  for (const locale of locales) {
    const cases = await getCaseStudies(locale);
    for (const item of cases) params.push({ locale, slug: item.slug });
  }
  return params;
}
