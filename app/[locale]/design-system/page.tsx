import { setRequestLocale } from "next-intl/server";
import { DesignSystemDemo } from "@/components/public/design-system-demo";
import { routing } from "@/i18n/config";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function DesignSystemPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
      <DesignSystemDemo />
    </main>
  );
}