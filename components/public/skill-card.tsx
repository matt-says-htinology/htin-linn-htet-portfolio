import {
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { SkillGroup } from "@/types/portfolio";
import { TechnologyBadge } from "@/components/public/technology-badge";

const ICON_MAP: Record<string, LucideIcon> = {
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench,
  code: Code2,
};

export function SkillCard({
  group,
  title,
  description,
}: {
  group: SkillGroup;
  title: string;
  description: string;
}) {
  const Icon = ICON_MAP[group.icon] ?? Layout;

  return (
    <article className="flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-5 ring-1 ring-foreground/5 transition-colors duration-300 motion-reduce:transition-none hover:border-primary/40">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="font-heading text-base font-semibold tracking-tight">
            {title}
          </h3>
          <p className="truncate font-mono text-xs text-muted-foreground">
            {group.id}
          </p>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">{description}</p>

      <div className="mt-auto flex flex-wrap gap-2">
        {group.items.map((item) => (
          <TechnologyBadge key={item}>{item}</TechnologyBadge>
        ))}
      </div>
    </article>
  );
}