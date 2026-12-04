import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { MonetagScript } from "@/components/ads/MonetagScript";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AjiraHub - Nafasi za Kazi Tanzania",
    template: "%s | AjiraHub",
  },
  description:
    "Nafasi za kazi Tanzania kila siku. Jobs from BrighterMonday, ZoomTanzania, Ajira Portal and official sources. Free for job seekers.",
  keywords: [
    "jobs Tanzania",
    "nafasi za kazi",
    "AjiraHub",
    "Dar es Salaam jobs",
    "Tanzania jobs",
  ],
  other: {
    monetag: "a24c67a7d454c7beb26d49b14db7f869",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="monetag" content="a24c67a7d454c7beb26d49b14db7f869" />
      </head>
      <body className={`${plusJakarta.variable} font-sans antialiased`}>
        {children}
        <MonetagScript />
      </body>
    </html>
  );
}
