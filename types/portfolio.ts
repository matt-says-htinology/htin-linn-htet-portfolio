export type ProjectCategory = "frontend" | "backend" | "fullstack";

export type Project = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  description: string;
  category: ProjectCategory;
  date: string;
  featured: boolean;
  technologies: string[];
  thumbnail: string | null;
  screenshots: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  problem: string;
  solution: string;
  features: string[];
  lessonsLearned: string[];
  relatedSlugs: string[];
};

export type SkillGroup = {
  id: "frontend" | "languages";
  icon: string;
  items: string[];
};

export type Strength = {
  name: string;
  description: string;
};

export type SocialLinkData = {
  platform: string;
  url: string;
  label?: string;
};

export type SiteProfile = {
  name: string;
  role: string;
  supportingLine: string;
  education: string;
  bio: string;
  philosophy: string;
  strengths: Strength[];
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  profileImage: string | null;
  location: string;
};