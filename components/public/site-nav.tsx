"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { ThemeSwitcher } from "@/components/public/theme-switcher";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { key: "work", href: "/#projects" },
  { key: "about", href: "/#about" },
  { key: "skills", href: "/#skills" },
  { key: "contact", href: "/#contact" },
] as const;

const linkClasses =
  "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 motion-reduce:transition-none hover:bg-muted/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function SiteNav() {
  const t = useTranslations("navigation");
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        openButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      previousFocus?.focus();
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
    openButtonRef.current?.focus();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/#home"
          className="group flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <span className="font-mono text-sm font-medium tracking-tight text-foreground/90 transition-colors duration-200 motion-reduce:transition-none group-hover:text-foreground">
            <span className="text-primary" aria-hidden="true">
              ~
            </span>
            /htin-linn-htet
          </span>
        </Link>

        <nav
          aria-label={t("label")}
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <Link key={item.key} href={item.href} className={linkClasses}>
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="hidden md:inline-flex"
          >
            <a href={site.resumeUrl} download>
              {t("resume")}
            </a>
          </Button>
          <Button
            ref={openButtonRef}
            type="button"
            variant="outline"
            size="icon"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            onClick={() => setOpen((value) => !value)}
            className="md:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {open && (
        <div
          ref={menuRef}
          id="mobile-menu"
          className={cn(
            "border-t border-border/60 md:hidden",
            "animate-in slide-in-from-top-1 duration-200 motion-reduce:animate-none",
          )}
        >
          <nav
            aria-label={t("label")}
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={closeMenu}
                className={cn(linkClasses, "px-4 py-3")}
              >
                {t(item.key)}
              </Link>
            ))}
            <a
              href={site.resumeUrl}
              download
              onClick={closeMenu}
              className={cn(linkClasses, "px-4 py-3")}
            >
              {t("resume")}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}