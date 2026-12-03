import type { Metadata } from "next";
import MarketNav from "@/components/market/MarketNav";
import Drawer from "@/components/market/Drawer";
import ProductModalHost from "@/components/market/ProductModalHost";
import { MarketProvider } from "@/components/market/store";
import "./marketplace.css";

export const metadata: Metadata = {
  title: { default: "CircularSource Materials Library", template: "%s | CircularSource" },
  description:
    "CircularSource by AMBIO-N: search and procure low impact, circular and sustainably certified materials from accredited suppliers.",
};

export default function MarketplaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <MarketProvider>
      <div className="mk">
        <MarketNav />
        <main id="main">{children}</main>
        <Drawer />
        <ProductModalHost />
      </div>
    </MarketProvider>
  );
}
