import { Download } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { site } from "@/data/site";
import { primarySocialLinks } from "@/data/social-links";
import { SocialLinks } from "@/components/public/social-links";
import { Button } from "@/components/ui/button";

export async function Footer() {
  const t = await getTranslations("footer");
  const actions = await getTranslations("actions");
  const meta = await getTranslations("metadata");

  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between lg:gap-12">
          <div className="max-w-sm space-y-3">
            <p className="font-heading text-base font-semibold tracking-tight">
              {meta("siteName")}
            </p>
            <p className="text-sm text-muted-foreground">{site.role}</p>
            <p className="text-sm text-muted-foreground">{t("tagline")}</p>
          </div>

          <div className="flex flex-col gap-5">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {t("connectTitle")}
            </p>
            <SocialLinks links={primarySocialLinks} showLabel />
            <div className="space-y-3 pt-1">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {t("resumeTitle")}
              </p>
              <Button asChild variant="outline" size="sm">
                <a href={site.resumeUrl} download>
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  {actions("downloadResume")}
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border/60 pt-6 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} {meta("siteName")} · {t("rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}