import type { Metadata } from "next";
import Script from "next/script";
import { Chakra_Petch, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import CookieBanner from "./components/CookieBanner";
import WhatsAppWidget from "./components/WhatsAppWidget";
import { LanguageProvider } from "./context/LanguageContext";

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-chakra-petch",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://jojiariki.com";
const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-WHW4WZC4";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Joji Ariki (J.A) | Full-Stack Developer (.NET · React · Next.js · TypeScript)",
    template: "%s | Joji Ariki",
  },
  description:
    "Joji Ariki (J.A), Full-Stack Developer with 5+ years of experience building scalable web platforms with .NET, C#, Blazor, React, Next.js, TypeScript, Node.js, PostgreSQL, SQL Server, Docker, Azure/AWS, and AI Agents. Based in Ribeirão Preto, SP, Brazil.",
  keywords: [
    "Joji Ariki",
    "J.A",
    "Full-Stack Developer",
    "Desenvolvedor Full-Stack",
    "Desarrollador Full-Stack",
    ".NET",
    "C#",
    "ASP.NET MVC",
    "Blazor",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "SQL Server",
    "Docker",
    "Azure",
    "AWS",
    "AI Agents",
    "Prompt Engineering",
    "Ribeirão Preto",
    "Spain Relocation",
    "PAC Visa",
  ],
  authors: [{ name: "Joji Ariki", url: "https://www.linkedin.com/in/joji-ariki" }],
  creator: "Joji Ariki",
  publisher: "Joji Ariki",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Joji Ariki | J.A",
    title: "Joji Ariki (J.A) | Full-Stack Developer (.NET · React · Next.js · TypeScript)",
    description:
      "5+ years delivering scalable web platforms with .NET, C#, React, Next.js, TypeScript, Cloud (Azure & AWS), and AI-powered engineering.",
    locale: "pt_BR",
    alternateLocale: ["en_US", "es_ES"],
    images: [
      {
        url: "/images/logo-joji-og.png",
        width: 800,
        height: 800,
        alt: "Joji Ariki | Full-Stack Developer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Joji Ariki (J.A) | Full-Stack Developer (.NET · React · Next.js · TypeScript)",
    description:
      "5+ years delivering scalable web platforms with .NET, C#, React, Next.js, TypeScript, Cloud (Azure & AWS), and AI-powered engineering.",
    images: [
      {
        url: "/images/logo-joji-og.png",
        width: 800,
        height: 800,
        alt: "Joji Ariki | Full-Stack Developer",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Joji Ariki",
      alternateName: "J.A",
      url: siteUrl,
      image: `${siteUrl}/images/logo-joji-og.png`,
      email: "mailto:joji.contato@hotmail.com",
      telephone: "+55-16-98834-7995",
      jobTitle: "Full-Stack Developer",
      description:
        "Full-Stack Developer with 5+ years of experience building modern, scalable web platforms using .NET, C#, Blazor, React, Next.js, TypeScript, Node.js, PostgreSQL, SQL Server, Docker, Azure, AWS, and AI Agents.",
      worksFor: {
        "@type": "Organization",
        name: "Nova Singular",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universidade Anhanguera",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ribeirão Preto",
        addressRegion: "SP",
        addressCountry: "BR",
      },
      sameAs: [
        "https://github.com/jojiwesley",
        "https://www.linkedin.com/in/joji-ariki",
      ],
      knowsLanguage: ["pt-BR", "en", "es"],
      knowsAbout: [
        ".NET",
        "C#",
        "ASP.NET MVC",
        "Blazor",
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "SQL Server",
        "Entity Framework Core",
        "Prisma",
        "Docker",
        "Microsoft Azure",
        "Amazon Web Services",
        "AI Agents",
        "Prompt Engineering",
        "Clean Code",
        "Core Web Vitals",
        "Technical SEO",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Joji Ariki (J.A) | Portfolio",
      inLanguage: ["pt-BR", "en", "es"],
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: "Joji Ariki (J.A) | Full-Stack Developer Portfolio",
      mainEntity: { "@id": `${siteUrl}/#person` },
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${chakraPetch.variable} ${ibmPlexSans.variable}`}
    >
      <body>
        {gtmId ? (
          <>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(gtmId)}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
              />
            </noscript>
            <Script id="gtm-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
            </Script>
            <Script
              id="gtm-script"
              src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`}
              strategy="afterInteractive"
            />
          </>
        ) : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <Navbar />
          {children}
          <CookieBanner />
          <WhatsAppWidget />
        </LanguageProvider>
      </body>
    </html>
  );
}
