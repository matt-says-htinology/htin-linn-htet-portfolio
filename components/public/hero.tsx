import { ArrowDown } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { site } from "@/data/site";
import { primarySocialLinks } from "@/data/social-links";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/public/reveal";
import { SocialLinks } from "@/components/public/social-links";
import { ProfileCard } from "@/components/public/profile-card";
import { TerminalPanel } from "@/components/public/terminal-panel";

export async function Hero() {
  const t = await getTranslations("hero");
  const actions = await getTranslations("actions");

  return (
    <section id="home" className="scroll-mt-16">
      <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-8">
        <Reveal>
          <ProfileCard />
        </Reveal>
        <Reveal delay={120}>
          <TerminalPanel />
        </Reveal>
      </div>

      <Reveal delay={240}>
        <div className="mt-8 flex flex-col gap-6">
          <p className="max-w-xl text-muted-foreground">{t("tagline")}</p>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#projects">{actions("viewProjects")}</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contact">{actions("contactMe")}</a>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <a href={site.resumeUrl} download>
                {actions("downloadResume")}
              </a>
            </Button>
          </div>

          <SocialLinks links={primarySocialLinks} />
        </div>
      </Reveal>

      <div className="mt-16 hidden justify-center md:flex">
        <a
          href="#about"
          aria-label={t("scrollHint")}
          className="inline-flex items-center gap-2 rounded-md text-sm text-muted-foreground transition-colors motion-reduce:transition-none hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {t("scrollHint")}
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}