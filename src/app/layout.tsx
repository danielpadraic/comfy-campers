import type { Metadata, Viewport } from "next";
import { Suspense, type ReactNode } from "react";
import { Fraunces, Nunito_Sans } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { HeaderFallback, SiteHeader } from "@/components/SiteHeader";
import { site } from "@/data/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const nunito = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Comfy Campers · Stay on-site or take a trailer on the road",
    template: "%s · Comfy Campers",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    title: "Comfy Campers",
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1B4332",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${nunito.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-cream font-sans text-ink">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Suspense fallback={<HeaderFallback />}>
          <SiteHeader />
        </Suspense>
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
