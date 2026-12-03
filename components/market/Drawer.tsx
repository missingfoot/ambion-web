"use client";

import { useEffect } from "react";
import { PRODUCTS, formatPrice } from "@/lib/marketplace";
import { CONTACT } from "@/lib/content";
import { useMarket } from "./store";
import { Close } from "./icons";

/* eslint-disable @next/next/no-img-element */

const TITLES = { wishlist: "Wish List", cart: "Cart", projects: "Projects" } as const;

export default function Drawer() {
  const { panel, setPanel, wishlist, projects, cart, toggleWishlist, toggleProject, setCartQty, removeFromCart, addToCart } = useMarket();

  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panel, setPanel]);

  if (!panel) return null;
  const byId = (id: string) => PRODUCTS.find((p) => p.id === id);

  const ids = panel === "wishlist" ? wishlist : panel === "projects" ? projects : cart.map((l) => l.id);
  const items = ids.map(byId).filter(Boolean) as typeof PRODUCTS;

  const total = cart.reduce((sum, l) => {
    const p = byId(l.id);
    return p?.pricePerKg != null ? sum + p.pricePerKg * l.qty : sum;
  }, 0);
  const hasEnquire = cart.some((l) => byId(l.id)?.pricePerKg == null);

  const quoteHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Procurement request")}&body=${encodeURIComponent(
    "Hello,\n\nI would like to procure the following materials:\n\n" +
      cart.map((l) => `- ${byId(l.id)?.name} (${byId(l.id)?.sku}): ${l.qty} kg`).join("\n") +
      "\n\nThanks,\n",
  )}`;

  return (
    <div className="mk-drawer" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && setPanel(null)}>
      <aside className="mk-drawer__panel" role="dialog" aria-modal="true" aria-label={TITLES[panel]}>
        <header className="mk-drawer__head">
          <h2>{TITLES[panel]}</h2>
          <button className="mk-icon-btn" onClick={() => setPanel(null)} aria-label="Close">
            <Close />
          </button>
        </header>

        {items.length === 0 ? (
          <p className="mk-drawer__empty">
            {panel === "cart"
              ? "Your cart is empty."
              : panel === "wishlist"
                ? "Tap the heart on any material to save it here."
                : "Add materials to a project to group them for a sourcing brief."}
          </p>
        ) : (
          <ul className="mk-drawer__list">
            {items.map((p) => {
              const line = cart.find((l) => l.id === p.id);
              return (
                <li key={p.id}>
                  <img src={p.img} alt="" />
                  <div>
                    <p className="mk-drawer__name">{p.name}</p>
                    <p className="mk-drawer__meta">{formatPrice(p.pricePerKg)} · {p.vendor}</p>
                    {panel === "cart" && line ? (
                      <div className="mk-drawer__qty">
                        <label>
                          <span className="sr-only">Quantity for {p.name}</span>
                          <input type="number" min={1} value={line.qty} onChange={(e) => setCartQty(p.id, Number(e.target.value))} /> kg
                        </label>
                        <button className="mk-link" onClick={() => removeFromCart(p.id)}>Remove</button>
                      </div>
                    ) : (
                      <div className="mk-drawer__qty">
                        <button className="mk-link" onClick={() => addToCart(p.id, p.minOrderKg)}>Add to cart</button>
                        <button className="mk-link" onClick={() => (panel === "wishlist" ? toggleWishlist(p.id) : toggleProject(p.id))}>
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {panel === "cart" && cart.length > 0 && (
          <footer className="mk-drawer__foot">
            <p>
              <span>Estimated total</span>
              <strong>£{total.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
            </p>
            {hasEnquire && <p className="mk-drawer__note">Plus “enquire within” items, priced by the vendor.</p>}
            <a className="mk-btn mk-btn--primary" href={quoteHref}>
              Request procurement
            </a>
          </footer>
        )}
      </aside>
    </div>
  );
}
