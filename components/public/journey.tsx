import { Route } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/public/section-heading";
import { PanelFrame } from "@/components/public/panel-frame";

export async function Journey() {
  const t = await getTranslations("journey");
  const nav = await getTranslations("navigation");

  return (
    <section id="journey" className="scroll-mt-16">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={nav("journey")}
        description={t("description")}
      />

      <PanelFrame
        title="journey.ts"
        className="border-dashed shadow-none"
      >
        <div className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Route className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <p className="font-heading text-base font-semibold tracking-tight">
              {t("placeholderTitle")}
            </p>
            <p className="text-sm text-muted-foreground">
              {t("placeholderText")}
            </p>
          </div>
        </div>
      </PanelFrame>
    </section>
  );
}