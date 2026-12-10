import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/lib/site";
import { store } from "@/lib/store";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Séra — Korean skincare, delivered across Sri Lanka",
    template: "%s · Séra",
  },
  description:
    "Original Korean skincare, beauty & hair care from SKIN1004, Beauty of Joseon, MISSHA and more — curated in Colombo, delivered islandwide with cash on delivery.",
  applicationName: store.name,
  openGraph: { type: "website", siteName: store.name, locale: "en_LK" },
  twitter: { card: "summary_large_image" },
  robots: store.demo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#efeeea",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
