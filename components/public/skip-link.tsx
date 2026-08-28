import { getTranslations } from "next-intl/server";

export async function SkipLink() {
  const t = await getTranslations("ui");

  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
    >
      {t("skipToContent")}
    </a>
  );
}