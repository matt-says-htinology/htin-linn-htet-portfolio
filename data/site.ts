import type { SiteProfile } from "@/types/portfolio";

export const site: SiteProfile = {
  name: "Htin Linn Htet",
  role: "Junior Software Developer",
  supportingLine: "Still Learning. Still Building. Still Becoming.",
  education: "Computer Science",
  bio: "I may still be learning, but I keep building, keep exploring, and keep finding better ways to turn ideas into useful things.",
  philosophy:
    "I don't just want to build projects. I want to build things that are useful.",
  strengths: [
    {
      name: "Energy",
      description: "I bring curiosity and enthusiasm into what I build.",
    },
    {
      name: "Multilingual",
      description: "Comfortable working across three languages.",
    },
    {
      name: "Passion",
      description: "I genuinely enjoy learning and creating with code.",
    },
    {
      name: "Resourcefulness",
      description: "I find ways forward when problems get difficult.",
    },
    {
      name: "Adaptability",
      description: "I learn quickly and adapt to new technologies.",
    },
  ],
  email: "htinlinnhtet.dev@gmail.com",
  githubUrl: "https://github.com/matt-says-htinology",
  linkedinUrl: "https://www.linkedin.com/in/htin-linn-htet-22112003nov",
  resumeUrl: "/resume/htin-linn-htet-resume.pdf",
  profileImage: "/images/profile.jpg",
  location: "Myanmar",
};

export const initials = site.name
  .split(" ")
  .map((part) => part.charAt(0))
  .join("");