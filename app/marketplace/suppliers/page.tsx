import type { Metadata } from "next";
import SupplierDirectory from "@/components/market/SupplierDirectory";

export const metadata: Metadata = { title: "Supplier Directory" };

export default function SuppliersPage() {
  return <SupplierDirectory />;
}
