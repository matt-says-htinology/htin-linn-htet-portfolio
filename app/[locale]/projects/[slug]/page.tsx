import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/config";
import {
  getAdjacentProjects,
  getAllProjects,
  getProjectBySlug,
  getRelatedProjects,
} from "@/data/projects";
import { ProjectDetail } from "@/components/public/project-detail";
import { SkipLink } from "@/components/public/skip-link";
import { SiteNav } from "@/components/public/site-nav";
import { Footer } from "@/components/public/footer";

export function generateStaticParams() {
  const projects = getAllProjects();
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const ogImage = project.thumbnail
    ? {
        url: new URL(project.thumbnail, siteUrl).toString(),
        width: 1200,
        height: 630,
        alt: project.title,
      }
    : undefined;

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      type: "article",
      url: `/projects/${project.slug}`,
      ...(ogImage && { images: [ogImage] }),
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title: project.title,
      description: project.shortDescription,
      ...(ogImage && { images: [ogImage.url] }),
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);

  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const projectsT = await getTranslations("projects");
  const relatedProjects = getRelatedProjects(project);
  const { previous, next } = getAdjacentProjects(project);

  return (
    <>
      <SkipLink />
      <SiteNav />
      <main
        id="main"
        className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6"
      >
        <ProjectDetail
          project={project}
          categoryLabel={projectsT(`categories.${project.category}`)}
          relatedProjects={relatedProjects}
          relatedCategoryLabel={(category) =>
            projectsT(`categories.${category}`)
          }
          previous={previous}
          next={next}
        />
      </main>
      <Footer />
    </>
  );
}