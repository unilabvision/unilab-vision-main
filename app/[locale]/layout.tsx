import type { Metadata } from "next";
import { Syne } from "next/font/google";
import { Arimo } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import ConditionalLayout from "../components/ConditionalLayout";
import CookieBanner from "../components/CookieBanner";
import "../globals.css";
import Script from "next/script";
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

        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-W94586N6');
          `}
        </Script>

        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "rx8jtq7mkd");
          `}
        </Script>
      </head>
      <body className="min-h-screen bg-[#fff] dark:bg-neutral-900 font-arimo">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W94586N6"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        <ConditionalLayout locale={locale}>
          {children}
        </ConditionalLayout>
        <CookieBanner locale={locale} />
      </body>
    </html>
  );
}