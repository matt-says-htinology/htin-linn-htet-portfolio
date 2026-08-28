import { getTranslations } from "next-intl/server";
import { site } from "@/data/site";
import { SectionHeading } from "@/components/public/section-heading";
import { PanelFrame } from "@/components/public/panel-frame";
import { Reveal } from "@/components/public/reveal";

export async function About() {
  const t = await getTranslations("about");
  const nav = await getTranslations("navigation");

  const rows = [
    { key: "name", value: site.name },
    { key: "education", value: site.education },
    { key: "role", value: site.role },
    { key: "location", value: site.location },
  ];

  return (
    <section id="about" className="scroll-mt-16">
      <SectionHeading eyebrow={t("eyebrow")} title={nav("about")} />

      <Reveal>
        <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,20rem)] lg:items-start">
          <div className="space-y-4 text-muted-foreground">
            <p className="text-lg font-medium text-foreground">{t("lead")}</p>
            <p>{site.bio}</p>
            <figure className="border-l-2 border-primary pl-4 pt-1">
              <blockquote className="font-heading text-base font-medium text-foreground">
                {site.philosophy}
              </blockquote>
            </figure>
          </div>

          <PanelFrame
            title={t("panelLabel")}
            className="w-full lg:sticky lg:top-24"
          >
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed sm:text-sm">
              <code className="block">
                <div>
                  const <span className="text-primary">developer</span> = {"{"}
                </div>
                {rows.map((row) => (
                  <div key={row.key} className="ml-4">
                    <span className="text-primary">{row.key}</span>
                    <span>: &quot;</span>
                    <span className="text-muted-foreground">{row.value}</span>
                    <span>&quot;,</span>
                  </div>
                ))}
                <div>{"};"}</div>
              </code>
            </pre>
          </PanelFrame>
        </div>
      </Reveal>
    </section>
  );
}