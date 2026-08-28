import { getTranslations } from "next-intl/server";
import { site } from "@/data/site";
import { ProfileImage } from "@/components/public/profile-image";

export async function ProfileCard() {
  const t = await getTranslations("hero");

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card ring-1 ring-foreground/5 shadow-sm">
      <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-2.5">
        <span className="font-mono text-xs font-medium tracking-[0.2em] text-muted-foreground">
          01 / {t("profileLabel").toUpperCase()}
        </span>
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-success/70" />
          <span className="h-2 w-2 rounded-full bg-warning/70" />
          <span className="h-2 w-2 rounded-full bg-destructive/70" />
        </span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-8 text-center">
        <ProfileImage
          src={site.profileImage}
          name={site.name}
          alt={site.name}
          priority
          className="h-28 w-28 sm:h-32 sm:w-32"
        />
        <div className="space-y-1">
          <h1 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
            {site.name}
          </h1>
          <p className="text-sm font-medium text-primary">{site.role}</p>
          <p className="text-xs text-muted-foreground">{site.supportingLine}</p>
        </div>
      </div>
    </div>
  );
}