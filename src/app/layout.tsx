import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AdScripts } from "@/components/layout/AdScripts";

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
    "Nafasi za kazi Tanzania kila siku. Jobs from ZoomTanzania, BrighterMonday and official sources. Free for job seekers.",
  keywords: [
    "jobs Tanzania",
    "nafasi za kazi",
    "AjiraHub",
    "Dar es Salaam jobs",
    "Tanzania jobs",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${plusJakarta.variable} font-sans antialiased`}>
        {children}
        {/* Ads only load on client side */}
        <AdScripts />
      </body>
    </html>
  );
}
