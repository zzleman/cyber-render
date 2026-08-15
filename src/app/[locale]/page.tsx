import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Hardware } from "@/components/sections/hardware";
import { SystemSelector } from "@/components/sections/system-selector";
import { Software } from "@/components/sections/software";
import { Pricing } from "@/components/sections/pricing";
import { Steps } from "@/components/sections/steps";
import { Advantages } from "@/components/sections/advantages";
import { BeforeAfter } from "@/components/sections/before-after";
import { Testimonials } from "@/components/sections/testimonials";
import { Cases } from "@/components/sections/cases";
import { Faq } from "@/components/sections/faq";
import { FreeTest } from "@/components/sections/free-test";
import { Contact } from "@/components/sections/contact";
import { StructuredData } from "@/components/structured-data";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <StructuredData locale={locale as Locale} />
      <Hero />
      <About />
      <Services />
      <Hardware />
      <SystemSelector />
      <Software />
      <Pricing />
      <Steps />
      <Advantages />
      <BeforeAfter />
      <Testimonials />
      <Cases locale={locale as Locale} limit={4} />
      <Faq />
      <FreeTest />
      <Contact />
    </>
  );
}
