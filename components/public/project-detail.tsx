import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { GithubIcon } from "@/components/public/brand-icons";
import { ProjectThumbnail } from "@/components/public/project-thumbnail";
import { TechnologyBadge } from "@/components/public/technology-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectGrid } from "@/components/public/project-grid";
import type { Project, ProjectCategory } from "@/types/portfolio";

type ProjectDetailProps = {
  project: Project;
  categoryLabel: string;
  relatedProjects: Project[];
  relatedCategoryLabel: (category: ProjectCategory) => string;
  previous: Project | null;
  next: Project | null;
};

function CaseStudySection({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs text-primary/70" aria-hidden="true">
          {label}
        </span>
        <h2 className="font-heading text-lg font-semibold tracking-tight">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-sm text-muted-foreground"
        >
          <span
            aria-hidden="true"
            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export async function ProjectDetail({
  project,
  categoryLabel,
  relatedProjects,
  relatedCategoryLabel,
  previous,
  next,
}: ProjectDetailProps) {
  const t = await getTranslations("projectDetail");
  const projectsT = await getTranslations("projects");

  return (
    <article>
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors motion-reduce:transition-none hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{t("backToProjects")}</span>
      </Link>

      <header className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{categoryLabel}</Badge>
          {project.featured && <Badge>{projectsT("featured")}</Badge>}
        </div>
        <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          {project.title}
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          {project.tagline}
        </p>
      </header>

      <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card ring-1 ring-foreground/5 shadow-sm">
        <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/80" />
          </span>
          <span className="ml-2 truncate font-mono text-xs text-muted-foreground">
            {project.slug}.app
          </span>
        </div>
        <ProjectThumbnail
          title={project.title}
          category={categoryLabel}
          technologies={project.technologies}
          imageSrc={project.thumbnail}
          className="rounded-none border-0"
        />
      </div>

      <div className="mt-10 space-y-10">
        <CaseStudySection label="// overview" title={t("overview")}>
          <p className="text-muted-foreground">{project.description}</p>
        </CaseStudySection>

        <CaseStudySection label="// problem" title={t("problem")}>
          <p className="text-muted-foreground">{project.problem}</p>
        </CaseStudySection>

        <CaseStudySection label="// solution" title={t("solution")}>
          <p className="text-muted-foreground">{project.solution}</p>
        </CaseStudySection>

        <CaseStudySection label="// features" title={t("features")}>
          <BulletList items={project.features} />
        </CaseStudySection>

        <CaseStudySection label="// tech-stack" title={t("techStack")}>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <TechnologyBadge key={tech}>{tech}</TechnologyBadge>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection label="// screenshots" title={t("screenshots")}>
          {project.screenshots.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {project.screenshots.map((src, index) => (
                <div
                  key={src}
                  className="relative aspect-video overflow-hidden rounded-lg border border-border"
                >
                  <Image
                    src={src}
                    alt={`${project.title} — screenshot ${index + 1}`}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border bg-muted/30 p-6 text-sm text-muted-foreground">
              {t("screenshotsEmpty")}
            </div>
          )}
        </CaseStudySection>

        {project.githubUrl || project.liveUrl ? (
          <CaseStudySection label="// links" title={t("links")}>
            <div className="flex flex-wrap gap-2">
              {project.githubUrl && (
                <Button asChild variant="outline">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon className="h-4 w-4" aria-hidden="true" />
                    {t("github")}
                  </a>
                </Button>
              )}
              {project.liveUrl && (
                <Button asChild>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    {t("liveDemo")}
                  </a>
                </Button>
              )}
            </div>
          </CaseStudySection>
        ) : null}

        <CaseStudySection label="// lessons" title={t("lessonsLearned")}>
          <BulletList items={project.lessonsLearned} />
        </CaseStudySection>
      </div>

      {relatedProjects.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-heading text-2xl font-semibold tracking-tight">
            {t("relatedProjects")}
          </h2>
          <ProjectGrid
            projects={relatedProjects}
            getCategoryLabel={relatedCategoryLabel}
          />
        </section>
      )}

      <nav
        aria-label={t("relatedProjects")}
        className="mt-14 flex items-center justify-between gap-4 border-t border-border/60 pt-6"
      >
        {previous ? (
          <Button asChild variant="ghost">
            <Link href={`/projects/${previous.slug}`}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="max-w-[12rem] truncate">{previous.title}</span>
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button asChild variant="ghost">
            <Link href={`/projects/${next.slug}`}>
              <span className="max-w-[12rem] truncate">{next.title}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}