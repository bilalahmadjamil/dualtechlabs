import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/newsreader/400.css";
import "@fontsource/newsreader/400-italic.css";
import "@fontsource/newsreader/500.css";
import "@fontsource/newsreader/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getSiteUrl } from "@/config/site";

const siteDescription =
  "DualTech Labs builds proprietary software products and partners with ambitious businesses to architect, design, and engineer theirs.";

const googleVerification =
  typeof process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION === "string" &&
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.trim() !== ""
    ? process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.trim()
    : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "DUALTECH LABS — Technology Products & Product Engineering",
    template: "%s | DUALTECH LABS",
  },
  description: siteDescription,
  applicationName: "DualTech Labs",
  authors: [{ name: "DualTech Labs", url: getSiteUrl() }],
  creator: "DualTech Labs",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "DualTech Labs",
    title: "DUALTECH LABS — Technology Products & Product Engineering",
    description: siteDescription,
    url: "/",
    images: [
      {
        url: "/images/hero-editorial.jpg",
        width: 1200,
        height: 630,
        alt: "DualTech Labs — Technology Products & Product Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DUALTECH LABS — Technology Products & Product Engineering",
    description: siteDescription,
    images: ["/images/hero-editorial.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white text-ink font-sans antialiased selection:bg-cobalt selection:text-paper min-h-screen flex flex-col">
        <SeoJsonLd />
        <div id="page-shell" className="min-h-screen flex flex-col">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-obsidian focus:text-paper focus:px-4 focus:py-2.5 focus:text-xs focus:font-mono"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </body>
    </html>
  );
}
