import { setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/config";
import { SkipLink } from "@/components/public/skip-link";
import { SiteNav } from "@/components/public/site-nav";
import { Hero } from "@/components/public/hero";
import { About } from "@/components/public/about";
import { Strengths } from "@/components/public/strengths";
import { Skills } from "@/components/public/skills";
import { ProjectsSection } from "@/components/public/projects-section";
import { Journey } from "@/components/public/journey";
import { Contact } from "@/components/public/contact";
import { Footer } from "@/components/public/footer";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const activeLocale = locale as Locale;

  return (
    <>
      <SkipLink />
      <SiteNav />
      <main
        id="main"
        className="mx-auto w-full max-w-6xl px-4 sm:px-6"
      >
        <div className="flex min-h-screen flex-col">
          <div className="flex-1 space-y-24 py-16 sm:py-24">
            <Hero />
            <About />
            <Strengths />
            <Skills />
            <ProjectsSection />
            <Journey />
            <Contact locale={activeLocale} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}