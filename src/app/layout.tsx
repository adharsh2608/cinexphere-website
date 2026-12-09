import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SkipLink from "@/components/SkipLink";
import RevealObserver from "@/components/RevealObserver";
import IntroLoader, { INTRO_SCRIPT } from "@/components/IntroLoader";
import { site, whatsappHref } from "@/content/site";
import { IconChat } from "@/components/Icons";
import { IS_PREVIEW } from "@/lib/paths";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-montserrat", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Cinexphere | Premium Audio & Home Theatre Solutions", template: "%s | Cinexphere" },
  description: site.description,
  applicationName: "Cinexphere",
  openGraph: { type: "website", siteName: "Cinexphere", title: "Cinexphere | Premium Audio & Home Theatre Solutions", description: site.description, images: [{ url: `${site.url}/images/hero-1600.webp`, width: 1600, height: 900, alt: "A dark listening room with walnut floor-standing speakers" }] },
  twitter: { card: "summary_large_image" },
  robots: IS_PREVIEW ? { index: false, follow: false } : { index: true, follow: true },
  ...(IS_PREVIEW ? { other: { "claude:search": "Website preview for Cinexphere, a premium audio and home theatre company. Browse a dark, cinematic multi-page site with services, products, projects, contact and listening-session booking pages. Resembles a luxury hi-fi brand website." } } : {}),
};

export const viewport: Viewport = { themeColor: "#0E0E10", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const wa = site.contact.whatsapp;
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased">
        <IntroLoader />
        <SkipLink />
        <Header />
        <main id="main" className="page-enter">{children}</main>
        <Footer />
        <RevealObserver />
        {wa && (
          <a href={whatsappHref(wa)} target="_blank" rel="noopener noreferrer" aria-label="Chat with Cinexphere on WhatsApp"
            className="fixed bottom-5 right-5 z-30 inline-flex h-14 w-14 items-center justify-center border border-white bg-cinema text-white hover:bg-white hover:text-cinema">
            <IconChat size={24} />
          </a>
        )}
      </body>
    </html>
  );
}
