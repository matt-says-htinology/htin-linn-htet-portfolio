import { getTranslations } from "next-intl/server";
import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/public/section-heading";
import { SkillCard } from "@/components/public/skill-card";
import { Reveal } from "@/components/public/reveal";

export async function Skills() {
  const t = await getTranslations("skills");
  const nav = await getTranslations("navigation");

  return (
    <section id="skills" className="scroll-mt-16">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={nav("skills")}
        description={t("description")}
      />

      <Reveal>
        <ul className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <li key={group.id} className="h-full">
              <SkillCard
                group={group}
                title={t(`groups.${group.id}.title`)}
                description={t(`groups.${group.id}.description`)}
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}