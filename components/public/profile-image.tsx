import Image from "next/image";
import { cn } from "@/lib/utils";

export type ProfileImageProps = {
  src?: string | null;
  alt: string;
  name: string;
  className?: string;
  priority?: boolean;
};

export function ProfileImage({
  src,
  alt,
  name,
  className,
  priority = false,
}: ProfileImageProps) {
  const initials = name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("");

  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={320}
        height={320}
        priority={priority}
        className={cn(
          "aspect-square h-40 w-40 rounded-2xl border border-border object-cover ring-1 ring-foreground/10",
          className,
        )}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "flex aspect-square h-40 w-40 select-none items-center justify-center rounded-2xl border border-border",
        "bg-gradient-to-br from-primary/20 via-accent to-secondary ring-1 ring-foreground/10",
        className,
      )}
    >
      <span className="font-heading text-4xl font-semibold tracking-tight text-primary">
        {initials}
      </span>
    </div>
  );
}