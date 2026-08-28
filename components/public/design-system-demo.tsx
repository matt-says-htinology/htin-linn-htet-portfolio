"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { ThemeSwitcher } from "@/components/public/theme-switcher";
import { SocialLinks } from "@/components/public/social-links";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const socialDemoLinks = [
  { platform: "github", url: "https://github.com" },
  { platform: "linkedin", url: "https://www.linkedin.com" },
  { platform: "facebook", url: "https://www.facebook.com" },
  { platform: "instagram", url: "https://www.instagram.com" },
  { platform: "telegram", url: "https://telegram.org" },
  { platform: "email", url: "mailto:hello@example.com" },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function Swatch({ token, label }: { token: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="h-10 w-10 shrink-0 rounded-md border border-border"
        style={{ backgroundColor: `var(--${token})` }}
      />
      <div className="text-sm">
        <p className="font-medium">{label}</p>
        <p className="font-mono text-xs text-muted-foreground">--{token}</p>
      </div>
    </div>
  );
}

function ThemeStatus() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Skeleton className="h-5 w-16" />
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className="text-muted-foreground">{resolvedTheme}</span>
      <Badge variant={resolvedTheme === "dark" ? "secondary" : "default"}>
        {resolvedTheme === "dark" ? "Midnight" : "Clean Light"}
      </Badge>
    </div>
  );
}

export function DesignSystemDemo() {
  const t = useTranslations("designSystem");

  const checklist = [
    "toggle",
    "reload",
    "system",
    "noFlash",
    "hydration",
    "keyboard",
    "reducedMotion",
  ] as const;

  return (
    <div className="space-y-12">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            {t("title")}
          </h1>
          <p className="mt-1 text-muted-foreground">{t("description")}</p>
        </div>
        <div className="flex items-center gap-3">
          <ThemeSwitcher />
        </div>
      </header>

      <ThemeStatus />

      <Section title={t("themeBehavior")}>
        <Card>
          <CardHeader>
            <CardTitle>{t("howToVerify")}</CardTitle>
            <CardDescription>{t("themeBehaviorDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground">
              {checklist.map((key) => (
                <li key={key}>{t(`checklist.${key}`)}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </Section>

      <Section title={t("colors")}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Swatch token="background" label="background" />
          <Swatch token="foreground" label="foreground" />
          <Swatch token="card" label="card" />
          <Swatch token="card-foreground" label="card-foreground" />
          <Swatch token="popover" label="popover" />
          <Swatch token="primary" label="primary" />
          <Swatch token="secondary" label="secondary" />
          <Swatch token="muted" label="muted" />
          <Swatch token="accent" label="accent" />
          <Swatch token="destructive" label="destructive" />
          <Swatch token="success" label="success" />
          <Swatch token="warning" label="warning" />
        </div>
      </Section>

      <Section title={t("typography")}>
        <Card>
          <CardContent className="space-y-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">
                Heading 1
              </h1>
              <p className="text-muted-foreground">
                Lightweight, focused, and built for the web.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Heading 2
              </h2>
              <p className="text-muted-foreground">
                Secondary heading with supporting text.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">
                Heading 3
              </h3>
              <p className="text-sm text-muted-foreground">
                Muted paragraph text in the default sans stack.
              </p>
            </div>
            <Separator />
            <p>{t("typographyBody")}</p>
            <p className="font-mono text-sm text-primary">{t("typographyMono")}</p>
            <p className="text-sm text-muted-foreground">{t("typographyMyanmar")}</p>
          </CardContent>
        </Card>
      </Section>

      <Section title={t("buttons")}>
        <div className="flex flex-wrap items-center gap-3">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="xs">Extra small</Button>
          <Button size="sm">Small</Button>
          <Button>Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" aria-label="Icon button">
            +
          </Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>

      <Section title={t("cardsBadges")}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>{t("sampleProjects")}</CardTitle>
              <CardDescription>{t("sampleProjectsDescription")}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Badge>React</Badge>
              <Badge variant="secondary">Next.js</Badge>
              <Badge variant="outline">TypeScript</Badge>
              <Badge variant="destructive">Beta</Badge>
            </CardContent>
            <CardFooter>
              <Button size="sm">{t("viewProject")}</Button>
            </CardFooter>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardTitle>{t("compactCard")}</CardTitle>
              <CardDescription>{t("compactCardDescription")}</CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary">{t("statusCleanLight")}</Badge>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section title={t("forms")}>
        <Card>
          <CardHeader>
            <CardTitle>{t("formTitle")}</CardTitle>
            <CardDescription>{t("formDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="space-y-4"
              onSubmit={(event) => {
                event.preventDefault();
                toast.success(t("formSubmitted"));
              }}
            >
              <div className="grid gap-2">
                <Label htmlFor="name">{t("formName")}</Label>
                <Input id="name" placeholder={t("formNamePlaceholder")} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">{t("formEmail")}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={t("formEmailPlaceholder")}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="subject">{t("formSubject")}</Label>
                <Select>
                  <SelectTrigger id="subject" className="w-full">
                    <SelectValue placeholder={t("formSubjectPlaceholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hello">{t("formSubjectHello")}</SelectItem>
                    <SelectItem value="project">{t("formSubjectProject")}</SelectItem>
                    <SelectItem value="collab">{t("formSubjectCollab")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="message">{t("formMessage")}</Label>
                <Textarea
                  id="message"
                  placeholder={t("formMessagePlaceholder")}
                  required
                />
              </div>
              <Button type="submit">{t("formSubmit")}</Button>
            </form>
          </CardContent>
        </Card>
      </Section>

      <Section title={t("tabs")}>
        <Tabs defaultValue="projects">
          <TabsList>
            <TabsTrigger value="projects">{t("tabProjects")}</TabsTrigger>
            <TabsTrigger value="skills">{t("tabSkills")}</TabsTrigger>
            <TabsTrigger value="contact">{t("tabContact")}</TabsTrigger>
          </TabsList>
          <TabsContent value="projects" className="pt-2">
            <p className="text-muted-foreground">{t("tabProjectsContent")}</p>
          </TabsContent>
          <TabsContent value="skills" className="pt-2">
            <p className="text-muted-foreground">{t("tabSkillsContent")}</p>
          </TabsContent>
          <TabsContent value="contact" className="pt-2">
            <p className="text-muted-foreground">{t("tabContactContent")}</p>
          </TabsContent>
        </Tabs>
      </Section>

      <Section title={t("table")}>
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableCaption>{t("tableCaption")}</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("tableProject")}</TableHead>
                  <TableHead>{t("tableStack")}</TableHead>
                  <TableHead>{t("tableStatus")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Portfolio</TableCell>
                  <TableCell>Next.js</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{t("tableStatusInProgress")}</Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Task manager</TableCell>
                  <TableCell>React</TableCell>
                  <TableCell>
                    <Badge>{t("tableStatusShipped")}</Badge>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Weather app</TableCell>
                  <TableCell>TypeScript</TableCell>
                  <TableCell>
                    <Badge variant="destructive">{t("tableStatusArchived")}</Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Section>

      <Section title={t("dialogsMenusToasts")}>
        <div className="flex flex-wrap items-center gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button>{t("dialogOpen")}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("dialogTitle")}</DialogTitle>
                <DialogDescription>{t("dialogDescription")}</DialogDescription>
              </DialogHeader>
              <DialogFooter showCloseButton>
                <Button onClick={() => toast.success(t("dialogConfirmed"))}>
                  {t("dialogConfirm")}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">{t("menuOpen")}</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>{t("menuLabel")}</DropdownMenuLabel>
              <DropdownMenuItem>{t("menuProfile")}</DropdownMenuItem>
              <DropdownMenuItem>{t("menuSettings")}</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                {t("menuSignOut")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="secondary"
            onClick={() => toast.info(t("toastInfo"))}
          >
            {t("toastInfo")}
          </Button>
          <Button
            variant="secondary"
            onClick={() => toast.warning(t("toastWarning"))}
          >
            {t("toastWarning")}
          </Button>
          <Button
            variant="secondary"
            onClick={() => toast.error(t("toastError"))}
          >
            {t("toastError")}
          </Button>
        </div>
      </Section>

      <Section title={t("socialLinks")}>
        <SocialLinks links={socialDemoLinks} />
        <SocialLinks links={socialDemoLinks} showLabel />
      </Section>
    </div>
  );
}