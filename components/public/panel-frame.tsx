import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type PanelFrameProps = {
  title: string;
  children: ReactNode;
  className?: string;
  dotSize?: "sm" | "md";
};

export function PanelFrame({
  title,
  children,
  className,
  dotSize = "md",
}: PanelFrameProps) {
  const dot = dotSize === "md" ? "h-2.5 w-2.5" : "h-2 w-2";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-card ring-1 ring-foreground/5 shadow-sm",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className={cn(dot, "rounded-full bg-destructive/80")} />
          <span className={cn(dot, "rounded-full bg-warning/80")} />
          <span className={cn(dot, "rounded-full bg-success/80")} />
        </span>
        <span className="ml-2 truncate font-mono text-xs text-muted-foreground">
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}