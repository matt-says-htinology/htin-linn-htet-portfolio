import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ProjectThumbnail } from "@/components/public/project-thumbnail";
import { TechnologyBadge } from "@/components/public/technology-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/public/brand-icons";
import type { Project } from "@/types/portfolio";

export async function ProjectCard({
  project,
  categoryLabel,
}: {
  project: Project;
  categoryLabel: string;
}) {
  const actions = await getTranslations("actions");
  const projectsT = await getTranslations("projects");
  const detailHref = `/projects/${project.slug}`;

  return (
    <article className="group/card flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card ring-1 ring-foreground/5 transition-[border-color,box-shadow] duration-300 motion-reduce:transition-none hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-success/80" />
        </span>
        <span className="ml-2 truncate rounded-md bg-background/60 px-2 py-0.5 font-mono text-xs text-muted-foreground">
          {project.slug}.app
        </span>
      </div>

      <Link
        href={detailHref}
        aria-label={`${project.title} — ${categoryLabel}`}
        className="group/thumb block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <div className="overflow-hidden">
          <ProjectThumbnail
            title={project.title}
            category={categoryLabel}
            technologies={project.technologies}
            imageSrc={project.thumbnail}
            badge={project.featured ? projectsT("featured") : undefined}
            className="rounded-none border-0 transition-transform duration-500 motion-reduce:transition-none group-hover/thumb:scale-[1.04]"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-lg font-semibold tracking-tight">
            <Link
              href={detailHref}
              className="rounded-sm transition-colors motion-reduce:transition-none hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {project.title}
            </Link>
          </h3>
          {project.featured && (
            <Badge className="shrink-0">{projectsT("featured")}</Badge>
          )}
        </div>

        <p className="text-sm text-muted-foreground">
          {project.shortDescription}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {project.technologies.slice(0, 5).map((tech) => (
            <TechnologyBadge key={tech}>{tech}</TechnologyBadge>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-border/60 pt-3">
          {project.githubUrl && (
            <Button variant="outline" size="sm" asChild>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                {actions("github")}
              </a>
            </Button>
          )}
          {project.liveUrl && (
            <Button size="sm" asChild>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                {actions("liveDemo")}
              </a>
            </Button>
          )}
          <Button variant="ghost" size="sm" asChild className="ml-auto">
            <Link href={detailHref}>
              {actions("viewProject")}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}