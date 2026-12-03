"use client";

import { useEffect } from "react";

// Locks page scrolling while an overlay (modal, drawer, filter sheet) is open.
// Uses position:fixed on <body> so iOS Safari can't scroll the page behind,
// and reference-counts so stacked overlays release correctly.

let locks = 0;
let savedY = 0;

export default function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    if (locks++ === 0) {
      savedY = window.scrollY;
      const b = document.body.style;
      b.position = "fixed";
      b.top = `-${savedY}px`;
      b.left = "0";
      b.right = "0";
      b.overflow = "hidden";
    }
    return () => {
      if (--locks === 0) {
        const b = document.body.style;
        b.position = b.top = b.left = b.right = b.overflow = "";
        window.scrollTo(0, savedY);
      }
    };
  }, [active]);
}
