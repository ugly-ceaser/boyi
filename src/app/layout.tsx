import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Instrument_Sans } from "next/font/google";
import { ClickTracker } from "@/components/layout/ClickTracker";
import { MobileApplyBar } from "@/components/layout/MobileApplyBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { site } from "@/content/site";
import "./globals.css";

const display = Instrument_Sans({ subsets: ["latin"], weight: ["500"], variable: "--font-instrument", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-hanken", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "BOYI: The Journey of Becoming",
    template: "%s · BOYI",
  },
  description: site.description,
  applicationName: "BOYI",
  openGraph: {
    type: "website",
    siteName: "BOYI",
    title: "BOYI: The Journey of Becoming",
    description: site.description,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#F5F1E8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileApplyBar />
        <ClickTracker />
      </body>
    </html>
  );
}
