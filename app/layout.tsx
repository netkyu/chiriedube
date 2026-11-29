import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/lib/data";
import JsonLd from "@/components/JsonLd";
import LazyCookieConsent from "@/components/LazyCookieConsent";
import ConsentModeDefaults from "@/components/ConsentModeDefaults";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import GoogleTagManager from "@/components/GoogleTagManager";
import {
  ogImage,
  organizationLd,
  pageOpenGraph,
  pageTwitter,
  websiteLd,
} from "@/lib/seo";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  // optional + no preload: do not compete with the LCP image on Slow 4G.
  display: "optional",
  preload: false,
  adjustFontFallback: true,
});

const homeTitle = "chiriedube.ro | Autoutilitare și remorci în Satu Mare";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: homeTitle,
    template: "%s | chiriedube.ro",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: "DUAL SKYTECH SRL", url: siteConfig.url }],
  creator: "DUAL SKYTECH SRL",
  publisher: "DUAL SKYTECH SRL",
  category: "vehicle rental",
  keywords: [
    "închirieri dube Satu Mare",
    "închirieri remorci",
    "autoutilitare de închiriat",
    "chiriedube",
    "închirieri auto Satu Mare",
  ],
  alternates: {
    canonical: "/",
    languages: { "ro-RO": siteConfig.url },
  },
  openGraph: pageOpenGraph({
    title: homeTitle,
    description: siteConfig.description,
    path: "/",
  }),
  twitter: pageTwitter({
    title: homeTitle,
    description: siteConfig.description,
  }),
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
  icons: {
    icon: [
      { url: "/favicon.ico?v=4", sizes: "any" },
      { url: "/favicon-16.png?v=4", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png?v=4", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png?v=4", sizes: "192x192", type: "image/png" },
      { url: "/icon.png?v=4", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=4", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico?v=4",
  },
  manifest: "/site.webmanifest",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FF6500" },
    { media: "(prefers-color-scheme: dark)", color: "#FF6500" },
  ],
  other: {
    "og:image:alt": ogImage.alt,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ro"
      className={`${plusJakarta.variable} ${plusJakarta.className} h-full antialiased`}
    >
      <head>
        {/* Synchronous Consent Mode defaults — must not use next/script queue */}
        <ConsentModeDefaults />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        {/* Content first so LCP image is early in HTML; schema after */}
        {children}
        <JsonLd data={organizationLd()} />
        <JsonLd data={websiteLd()} />
        <GoogleTagManager />
        <GoogleAnalytics />
        <LazyCookieConsent />
      </body>
    </html>
  );
}
