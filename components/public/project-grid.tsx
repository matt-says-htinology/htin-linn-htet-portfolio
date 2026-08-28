import { ProjectCard } from "@/components/public/project-card";
import type { Project, ProjectCategory } from "@/types/portfolio";

export function ProjectGrid({
  projects,
  getCategoryLabel,
}: {
  projects: Project[];
  getCategoryLabel: (category: ProjectCategory) => string;
}) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <li key={project.slug} className="h-full">
          <ProjectCard
            project={project}
            categoryLabel={getCategoryLabel(project.category)}
          />
        </li>
      ))}
    </ul>
  );
}