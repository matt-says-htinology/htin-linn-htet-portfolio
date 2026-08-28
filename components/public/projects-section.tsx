import { FolderGit2 } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getAllProjects } from "@/data/projects";
import { SectionHeading } from "@/components/public/section-heading";
import { ProjectGrid } from "@/components/public/project-grid";
import { Reveal } from "@/components/public/reveal";

export async function ProjectsSection() {
  const t = await getTranslations("projects");
  const nav = await getTranslations("navigation");
  const projects = getAllProjects();

  return (
    <section id="projects" className="scroll-mt-16">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={nav("projects")}
        description={t("description")}
      />

      <Reveal>
        {projects.length === 0 ? (
          <div className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-border bg-card p-8 ring-1 ring-foreground/5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <FolderGit2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <p className="font-heading text-base font-semibold tracking-tight">
                {t("empty")}
              </p>
              <p className="text-sm text-muted-foreground">
                {t("emptyDescription")}
              </p>
            </div>
          </div>
        ) : (
          <ProjectGrid
            projects={projects}
            getCategoryLabel={(category) => t(`categories.${category}`)}
          />
        )}
      </Reveal>
    </section>
  );
}