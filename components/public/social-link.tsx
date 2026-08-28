import { getSocialIcon } from "@/lib/social-icons";
import { cn } from "@/lib/utils";

export type SocialLinkProps = {
  platform: string;
  url: string;
  label?: string;
  showLabel?: boolean;
  className?: string;
};

export function SocialLink({
  platform,
  url,
  label,
  showLabel = false,
  className,
}: SocialLinkProps) {
  const { icon: Icon, label: platformLabel } = getSocialIcon(platform);
  const accessibleLabel = label ?? platformLabel;
  const opensNewTab = url.startsWith("http");

  return (
    <a
      href={url}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noopener noreferrer" : undefined}
      aria-label={accessibleLabel}
      title={accessibleLabel}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card text-muted-foreground",
        "transition-colors duration-200 motion-reduce:transition-none hover:border-primary/50 hover:text-primary",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        "h-10 w-10",
        showLabel && "h-10 w-auto px-4",
        className,
      )}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      {showLabel && <span className="text-sm font-medium">{accessibleLabel}</span>}
    </a>
  );
}