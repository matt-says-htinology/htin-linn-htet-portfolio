import { getTranslations } from "next-intl/server";
import { site } from "@/data/site";
import { SectionHeading } from "@/components/public/section-heading";
import { Reveal } from "@/components/public/reveal";

export async function Strengths() {
  const t = await getTranslations("strengths");

  return (
    <section id="strengths" className="scroll-mt-16">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("eyebrow")}
        description={t("description")}
      />

      <Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.strengths.map((strength, index) => (
            <li key={strength.name}>
              <article className="flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-5 ring-1 ring-foreground/5 transition-colors duration-300 motion-reduce:transition-none hover:border-primary/40">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-heading text-base font-semibold tracking-tight">
                    {strength.name}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  {strength.description}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}