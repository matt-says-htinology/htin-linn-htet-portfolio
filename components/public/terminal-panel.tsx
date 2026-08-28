import { Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { site } from "@/data/site";
import { PanelFrame } from "@/components/public/panel-frame";

export async function TerminalPanel() {
  const t = await getTranslations("hero");
  const results = t.raw("terminalResults") as string[];

  return (
    <PanelFrame title={t("terminalTitle")}>
      <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed sm:text-sm">
        <code className="block">
          <div className="flex gap-2">
            <span className="select-none text-primary" aria-hidden="true">
              $
            </span>
            <span>{t("terminalCommand")}</span>
          </div>
          <div className="mt-3 space-y-1.5">
            {results.map((result) => (
              <div
                key={result}
                className="flex items-center gap-2 text-success"
              >
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{result}</span>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <span>const {t("terminalVariable")} = {"{"}</span>
            <div className="ml-4">
              <span className="text-primary">{t("terminalNameKey")}</span>
              <span>: &quot;</span>
              <span className="text-muted-foreground">{site.name}</span>
              <span>&quot;,</span>
            </div>
            <div className="ml-4">
              <span className="text-primary">{t("terminalRoleKey")}</span>
              <span>: &quot;</span>
              <span className="text-muted-foreground">{site.role}</span>
              <span>&quot;,</span>
            </div>
            <div className="ml-4">
              <span className="text-primary">{t("terminalFocusKey")}</span>
              <span>: &quot;</span>
              <span className="text-muted-foreground">
                {t("terminalFocusValue")}
              </span>
              <span>&quot;,</span>
            </div>
            <div>{"};"}</div>
            <div className="mt-2 flex items-center gap-2 text-muted-foreground">
              <span aria-hidden="true">&gt;</span>
              <span
                className="inline-block h-4 w-2 animate-cursor-blink bg-foreground/70 motion-reduce:animate-none"
                aria-hidden="true"
              />
            </div>
          </div>
        </code>
      </pre>
    </PanelFrame>
  );
}