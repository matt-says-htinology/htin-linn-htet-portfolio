import type { SocialLinkData } from "@/types/portfolio";

export const socialLinks: SocialLinkData[] = [
  { platform: "github", url: "https://github.com/matt-says-htinology", label: "GitHub" },
  { platform: "linkedin", url: "https://www.linkedin.com/in/htin-linn-htet-22112003nov", label: "LinkedIn" },
  // Add real profile URLs below to surface these platforms. Links with a "#"
  // placeholder are filtered out at render time so they never show as broken.
  // { platform: "facebook", url: "#", label: "Facebook" },
  // { platform: "instagram", url: "#", label: "Instagram" },
  // { platform: "telegram", url: "#", label: "Telegram" },
  { platform: "email", url: "mailto:htinlinnhtet.dev@gmail.com", label: "Email" },
];

export const primarySocialLinks = socialLinks.filter((link) =>
  ["github", "linkedin", "email"].includes(link.platform),
);