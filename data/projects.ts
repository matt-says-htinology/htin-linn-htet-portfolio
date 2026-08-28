import type { Project } from "@/types/portfolio";

// ---------------------------------------------------------------------------
// EXAMPLE PROJECTS — Replace these with your real projects.
//
// To add a new project:
//   1. Create a folder: public/projects/<project-slug>/
//   2. Add images (thumbnail.webp, screenshot-1.webp, etc.)
//   3. Add one object to the array below.
// No UI code needs to change.
// ---------------------------------------------------------------------------

export const projects: Project[] = [
  {
    id: "example-1",
    slug: "portfolio-website",
    title: "Personal Portfolio",
    tagline: "A developer portfolio built with Next.js, TypeScript, and Tailwind CSS.",
    shortDescription:
      "A modern, accessible developer portfolio with dual themes, i18n support, and a component-driven architecture.",
    description:
      "A personal portfolio website designed to showcase projects and skills in a clean, developer-focused aesthetic. Built with Next.js App Router, TypeScript, and Tailwind CSS v4, it features a dual-theme system (Midnight Developer and Clean Light), internationalization support via next-intl, and a fully component-driven architecture using shadcn/ui primitives.",
    category: "fullstack",
    date: "2026-08",
    featured: true,
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "next-intl", "shadcn/ui"],
    thumbnail: null,
    screenshots: [],
    githubUrl: null,
    liveUrl: null,
    problem:
      "Finding a portfolio template that felt genuinely developer-focused — not generic SaaS — while remaining accessible, fast, and easy to maintain without a CMS or backend.",
    solution:
      "Built a static-first portfolio with a terminal-inspired design system, centralized CSS tokens for theme switching, and a data-driven architecture where adding a new project is just one object in a TypeScript file.",
    features: [
      "Dual-theme system with OS preference detection and localStorage persistence",
      "Internationalization ready with next-intl",
      "Component-driven architecture using shadcn/ui",
      "Fully static — no database, no backend, no CMS",
      "Accessible with keyboard navigation, focus states, and reduced motion support",
    ],
    lessonsLearned: [
      "Design tokens in CSS variables make theme switching reliable across components",
      "Static generation with Next.js gives excellent performance without infrastructure overhead",
      "Strongly typed data files prevent runtime errors and improve DX",
    ],
    relatedSlugs: ["weather-dashboard"],
  },
  {
    id: "example-2",
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    tagline: "A responsive weather app with location search and forecast visualization.",
    shortDescription:
      "A clean weather dashboard that fetches real-time data and displays forecasts with an intuitive, map-inspired UI.",
    description:
      "A frontend weather application that consumes a public weather API to display current conditions, multi-day forecasts, and location-based data. Built with React and TypeScript, it focuses on clean data visualization, responsive layouts, and graceful handling of API edge cases.",
    category: "frontend",
    date: "2026-06",
    featured: false,
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "OpenWeatherMap API"],
    thumbnail: null,
    screenshots: [],
    githubUrl: null,
    liveUrl: null,
    problem:
      "Most weather apps are cluttered or don't work well on mobile. I wanted a minimal, fast dashboard that shows exactly what you need without distractions.",
    solution:
      "Designed a single-page dashboard with a card-based layout, responsive grid, and lazy-loaded forecast charts. Used Vite for fast development and Tailwind for consistent styling.",
    features: [
      "Real-time weather data from OpenWeatherMap API",
      "Location search with autocomplete",
      "Multi-day forecast with visual icons",
      "Responsive design optimized for mobile and desktop",
      "Graceful error states for API failures",
    ],
    lessonsLearned: [
      "Working with public APIs teaches you to handle rate limits and unexpected response shapes gracefully",
      "Component composition with React makes it easy to swap out data visualization libraries",
      "Mobile-first design decisions pay off when scaling to larger screens",
    ],
    relatedSlugs: ["portfolio-website"],
  },
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | null {
  return projects.find((project) => project.slug === slug) ?? null;
}

export function getRelatedProjects(project: Project): Project[] {
  return project.relatedSlugs
    .map((slug) => projects.find((item) => item.slug === slug))
    .filter((item): item is Project => Boolean(item));
}

export function getAdjacentProjects(project: Project): {
  previous: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((item) => item.slug === project.slug);
  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : null,
  };
}
