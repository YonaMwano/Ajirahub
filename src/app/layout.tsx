import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { MonetagScript } from "@/components/ads/MonetagScript";
import { VisitorTracker } from "@/components/analytics/VisitorTracker";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ajirahub.online";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AjiraHub – Nafasi za Kazi Tanzania Leo",
    template: "%s | AjiraHub",
  },
  description:
    "Tafuta nafasi za kazi Tanzania kila siku. Jobs in Dar es Salaam, Arusha, Mwanza, Dodoma and more. Free job board for Tanzanians.",
  keywords: [
    "nafasi za kazi Tanzania",
    "jobs Tanzania",
    "AjiraHub",
    "ajira Tanzania",
    "Dar es Salaam jobs",
    "government jobs Tanzania",
    "vacancies Tanzania",
  ],
  authors: [{ name: "AjiraHub" }],
  creator: "AjiraHub",
  publisher: "AjiraHub",
  other: {
    "facebook-domain-verification": "cru83g2fj9fjufyxc4v4fnrt94m32u",
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_TZ",
    url: siteUrl,
    siteName: "AjiraHub",
    title: "AjiraHub – Nafasi za Kazi Tanzania Leo",
    description:
      "Tafuta nafasi za kazi Tanzania kila siku. Free job listings updated daily.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "AjiraHub – Nafasi za Kazi Tanzania" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AjiraHub – Nafasi za Kazi Tanzania",
    description: "Jobs in Tanzania updated daily. Free for job seekers.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sw" suppressHydrationWarning>
      <body className={`${plusJakarta.variable} font-sans antialiased`}>
        {children}
        <VisitorTracker />
        <Analytics />
        <MonetagScript />
      </body>
    </html>
  );
}
