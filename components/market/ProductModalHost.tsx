"use client";

import { useCallback } from "react";
import { PRODUCTS } from "@/lib/marketplace";
import ProductModal from "./ProductModal";
import { useMarket } from "./store";

// Renders the product detail modal on any marketplace page (library, drawer, directories).
export default function ProductModalHost() {
  const { product, openProduct } = useMarket();
  const onClose = useCallback(() => openProduct(null), [openProduct]);
  const p = PRODUCTS.find((x) => x.id === product);
  return p ? <ProductModal product={p} onClose={onClose} /> : null;
}
