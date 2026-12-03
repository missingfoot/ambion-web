import type { Metadata, Viewport } from "next";
import { Inter, Overpass } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const overpass = Overpass({ subsets: ["latin"], weight: ["300", "400", "600", "700", "800"], variable: "--font-overpass", display: "swap" });

const description =
  "AMBIO-N (CircularSource) connects buyers with accredited suppliers of sustainable and circular materials. Source low impact material to improve the sustainability footprint of end-products.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ambio-n.com"),
  title: {
    default: "AMBIO-N | Source low impact, circular materials",
    template: "%s | AMBIO-N",
  },
  description,
  icons: { icon: "/img/favicon.svg", apple: "/img/icon-legacy.png" },
  openGraph: {
    type: "website",
    siteName: "AMBIO-N",
    locale: "en_GB",
    title: "AMBIO-N | Source low impact, circular materials",
    description,
    images: ["/img/photos/hero-marketplace.jpg"],
  },
  twitter: { card: "summary_large_image", site: "@ambio_n" },
};

export const viewport: Viewport = { themeColor: "#045544" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${overpass.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
