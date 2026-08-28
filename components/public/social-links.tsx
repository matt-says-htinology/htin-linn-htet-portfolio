import { SocialLink, type SocialLinkProps } from "@/components/public/social-link";
import { cn } from "@/lib/utils";

export type SocialLinksProps = {
  links: Array<Omit<SocialLinkProps, "className">>;
  showLabel?: boolean;
  className?: string;
};

export function SocialLinks({ links, showLabel = false, className }: SocialLinksProps) {
  const validLinks = links.filter((link) => link.url && link.url !== "#");

  if (validLinks.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)}>
      {validLinks.map((link) => (
        <li key={link.url} className="list-none">
          <SocialLink {...link} showLabel={showLabel} />
        </li>
      ))}
    </ul>
  );
}