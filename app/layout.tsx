import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brand} — Banarasi Sarees, Varanasi`,
    template: `%s | ${site.brand}`,
  },
  description:
    "Arya Sadbhavana — handwoven Banarasi Katan Silk, Organza, Tissue and Georgette sarees direct from the looms of Varanasi. Wholesale and retail enquiries welcome.",
  applicationName: site.brand,
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icons/icon.svg", apple: "/icons/icon-192.png" },
  openGraph: {
    type: "website",
    siteName: site.brand,
    title: `${site.brand} — Banarasi Sarees, Varanasi`,
    description: "Handwoven Banarasi sarees direct from Varanasi. Wholesale & retail.",
    locale: "en_IN",
  },
  appleWebApp: { capable: true, title: site.brand, statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#0B4F4C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Jost:wght@300;400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
