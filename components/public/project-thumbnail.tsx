import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type ProjectThumbnailProps = {
  title: string;
  category: string;
  technologies: string[];
  badge?: string;
  imageSrc?: string | null;
  className?: string;
};

export function ProjectThumbnail({
  title,
  category,
  technologies,
  badge,
  imageSrc,
  className,
}: ProjectThumbnailProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex aspect-video w-full items-end overflow-hidden rounded-t-xl border-b border-border",
        "bg-gradient-to-br from-primary/15 via-accent to-secondary",
        className,
      )}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt=""
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      ) : null}
      <div className="flex w-full flex-col gap-2 p-4">
        <Badge
          variant="outline"
          className="w-fit bg-background/60 font-mono text-xs font-normal backdrop-blur-sm"
        >
          {category}
        </Badge>
        <span className="font-heading text-lg font-semibold tracking-tight">
          {title}
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          {technologies.join(" · ")}
        </span>
      </div>
      {badge && (
        <Badge
          variant="default"
          className="absolute right-3 top-3 bg-background/70 font-mono text-xs font-normal backdrop-blur-sm"
        >
          {badge}
        </Badge>
      )}
    </div>
  );
}