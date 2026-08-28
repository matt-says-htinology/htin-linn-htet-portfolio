import type { Locale } from "@/i18n/config";
import { primarySocialLinks } from "@/data/social-links";
import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/public/section-heading";
import { SocialLinks } from "@/components/public/social-links";
import { ContactForm } from "@/components/public/contact-form";
import { PanelFrame } from "@/components/public/panel-frame";
import { Reveal } from "@/components/public/reveal";

export async function Contact({ locale }: { locale: Locale }) {
  const t = await getTranslations("contact");
  const nav = await getTranslations("navigation");

  return (
    <section id="contact" className="scroll-mt-16">
      <SectionHeading eyebrow={t("eyebrow")} title={nav("contact")} />

      <Reveal>
        <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,24rem)] lg:items-start">
          <div className="space-y-6">
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              {t("headline")}
            </h2>
            <p className="max-w-xl text-muted-foreground">{t("description")}</p>
            <div className="space-y-3">
              <h3 className="font-mono text-sm text-muted-foreground">
                {t("orDirectly")}
              </h3>
              <SocialLinks links={primarySocialLinks} showLabel />
            </div>
          </div>

          <PanelFrame title={t("panelLabel")}>
            <div className="p-5">
              <h3 className="font-heading text-base font-semibold tracking-tight">
                {t("formTitle")}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {t("formDescription")}
              </p>
              <div className="mt-4">
                <ContactForm key={locale} />
              </div>
            </div>
          </PanelFrame>
        </div>
      </Reveal>
    </section>
  );
}