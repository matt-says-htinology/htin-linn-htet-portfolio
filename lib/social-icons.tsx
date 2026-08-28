import { Globe, Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TelegramIcon,
} from "@/components/public/brand-icons";

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "facebook"
  | "instagram"
  | "telegram"
  | "email";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const ICON_MAP: Record<SocialPlatform, IconComponent> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  telegram: TelegramIcon,
  email: Mail as IconComponent,
};

const FALLBACK_ICON: IconComponent = Globe as IconComponent;

export function getSocialIcon(platform: string): {
  icon: IconComponent;
  label: string;
} {
  const key = platform.toLowerCase() as SocialPlatform;
  const icon = ICON_MAP[key] ?? FALLBACK_ICON;
  return { icon, label: key };
}

export function isSupportedPlatform(
  platform: string,
): platform is SocialPlatform {
  return platform.toLowerCase() in ICON_MAP;
}