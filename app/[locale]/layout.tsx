import type { Metadata } from "next";
import { Syne } from "next/font/google";
import { Arimo } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import ConditionalLayout from "../components/ConditionalLayout";
import CookieBanner from "../components/CookieBanner";
import ConsentScripts from "../components/ConsentScripts";
import "../globals.css";
import { headers } from "next/headers";

// Font definitions
const syneSans = Syne({
  variable: "--font-syne-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const arimoSans = Arimo({
  variable: "--font-arimo-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

// Generate metadata function
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const locale = resolvedParams.locale || "tr";
  
  // Get current pathname from headers
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") || "/";
  
  // Remove locale from pathname if it exists
  const pathWithoutLocale = pathname.replace(`/${locale}`, "") || "/";
  
  // Build canonical URL with current path
  const canonicalUrl = `https://unilabvision.com/${locale}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`;
  const trPath = `https://unilabvision.com/tr${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`;
  const enPath = `https://unilabvision.com/en${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`;

  return {
    title:
      locale === "tr"
        ? "UNILAB Vision | Teknoloji ve İnovasyon Platformu"
        : "UNILAB Vision | Technology and Innovation Platform",
    description:
      locale === "tr"
        ? "UNILAB Vision, teknoloji ve inovasyon alanında girişimler ve projelerle geleceği şekillendiren bir platform."
        : "UNILAB Vision, a platform shaping the future with startups and projects in technology and innovation.",
    keywords:
      locale === "tr"
        ? [
            "UNILAB Vision",
            "teknoloji platformu",
            "inovasyon",
            "girişimler",
            "teknoloji ve startup",
          ]
        : [
            "UNILAB Vision",
            "technology platform",
            "innovation",
            "startups",
            "tech and startups",
          ],
    authors: [{ name: "UNILAB Vision" }],
    robots: "index, follow",
    alternates: {
      canonical: canonicalUrl,
      languages: {
        tr: trPath,
        en: enPath,
      },
    },
    openGraph: {
      title:
        locale === "tr"
          ? "UNILAB Vision | Teknoloji ve İnovasyon Platformu"
          : "UNILAB Vision | Technology and Innovation Platform",
      description:
        locale === "tr"
          ? "UNILAB Vision, teknoloji ve inovasyon alanında girişimler ve projelerle geleceği şekillendiren bir platform."
          : "UNILAB Vision, a platform shaping the future with startups and projects in technology and innovation.",
      url: canonicalUrl,
      siteName: "UNILAB Vision",
      images: [
        {
          url: "https://unilabvision.com/og-image.jpg",
          width: 1200,
          height: 630,
          alt: locale === "tr" ? "UNILAB Vision Platform Görseli" : "UNILAB Vision Platform Image",
        },
      ],
      locale: locale === "tr" ? "tr_TR" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title:
        locale === "tr"
          ? "UNILAB Vision | Teknoloji ve İnovasyon Platformu"
          : "UNILAB Vision | Technology and Innovation Platform",
      description:
        locale === "tr"
          ? "UNILAB Vision, teknoloji ve inovasyon alanında girişimler ve projelerle geleceği şekillendiren bir platform."
          : "UNILAB Vision, a platform shaping the future with startups and projects in technology and innovation.",
      images: ["https://unilabvision.com/twitter-image.jpg"],
    },
    other: {
      "script:ld+json": JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "UNILAB Vision",
        url: canonicalUrl,
        logo: "https://unilabvision.com/logo.png",
        description:
          locale === "tr"
            ? "UNILAB Vision, teknoloji ve inovasyon alanında girişimler ve projelerle geleceği şekillendiren bir platform."
            : "UNILAB Vision, a platform shaping the future with startups and projects in technology and innovation.",
        sameAs: [
          "https://twitter.com/unilabvision",
          "https://linkedin.com/company/unilabvision",
        ],
      }),
    },
  };
}

// Viewport export
export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// Static parameters
export function generateStaticParams() {
  return [
    { locale: "tr" },
    { locale: "en" },
  ];
}

// Layout component
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale || "tr";

  return (
    <html lang={locale} dir="ltr" className={`${syneSans.variable} ${arimoSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />

      </head>
      <body className="min-h-screen bg-[#fff] dark:bg-neutral-900 font-arimo">
        <ConsentScripts />
        <ConditionalLayout locale={locale}>
          {children}
        </ConditionalLayout>
        <CookieBanner locale={locale} />
      </body>
    </html>
  );
}
