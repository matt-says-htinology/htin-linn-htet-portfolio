import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter, JetBrains_Mono, Noto_Sans_Myanmar } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import { JsonLd } from "@/components/public/json-ld";
import { site } from "@/data/site";
import { skillGroups } from "@/data/skills";
import { socialLinks } from "@/data/social-links";
import { routing } from "@/i18n/config";
import "../globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const notoSansMyanmar = Noto_Sans_Myanmar({
  variable: "--font-myanmar",
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const openGraphLocales: Record<string, string> = {
  en: "en_US",
  my: "my_MM",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t("title"),
      template: `%s — ${t("siteName")}`,
    },
    description: t("description"),
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      url: "/",
      siteName: t("siteName"),
      title: t("title"),
      description: t("description"),
      locale: openGraphLocales[locale] ?? "en_US",
    },
    twitter: {
      card: "summary",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "metadata" });

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className="scroll-smooth motion-reduce:scroll-auto"
    >
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${notoSansMyanmar.variable} antialiased`}
      >
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": `${siteUrl}/#person`,
                name: site.name,
                jobTitle: site.role,
                email: site.email,
                url: siteUrl,
                image: site.profileImage
                  ? `${siteUrl}${site.profileImage}`
                  : undefined,
                sameAs: socialLinks
                  .filter(
                    (social) =>
                      !social.url.startsWith("mailto:") && social.url !== "#",
                  )
                  .map((social) => social.url),
                knowsAbout: skillGroups.flatMap((group) => group.items),
              },
              {
                "@type": "WebSite",
                "@id": `${siteUrl}/#website`,
                url: siteUrl,
                name: t("siteName"),
                inLanguage: ["en"],
                publisher: {
                  "@id": `${siteUrl}/#person`,
                },
              },
            ],
          }}
        />
        <NextIntlClientProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
          <Toaster />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}