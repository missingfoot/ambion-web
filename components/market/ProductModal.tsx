"use client";

import { useEffect, useRef, useState } from "react";
import { CERTIFICATES, formatGBP, formatPrice, formatQty, type Product } from "@/lib/marketplace";
import { CONTACT } from "@/lib/content";
import { useMarket } from "./store";
import { Cart, Close, Heart } from "./icons";
import ProjectPicker from "./ProjectPicker";
import QtyStepper from "./QtyStepper";
import Thumb from "./Thumb";
import useScrollLock from "./useScrollLock";

/* eslint-disable @next/next/no-img-element */

export default function ProductModal({ product: p, onClose }: { product: Product; onClose: () => void }) {
  const { wishlist, toggleWishlist, addToCart, setPanel } = useMarket();
  const [qty, setQty] = useState(p.minOrderKg);
  const [budget, setBudget] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const wished = wishlist.includes(p.id);
  const certs = CERTIFICATES.filter((c) => p.certificates.includes(c.slug));
  const price = p.pricePerKg;
  useScrollLock(true);

  useEffect(() => {
    setQty(p.minOrderKg);
    setBudget("");
    ref.current?.scrollTo(0, 0);
  }, [p]);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      e.preventDefault();
      e.stopPropagation();
      onClose();
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      prev?.focus();
    };
  }, [onClose]);

  const onBudget = (v: string) => {
    const clean = v.replace(/[^\d.]/g, "");
    setBudget(clean);
    const b = parseFloat(clean);
    if (price && !isNaN(b)) setQty(Math.min(p.qtyKg, Math.max(p.minOrderKg, Math.floor(b / price))));
  };
  const budgetN = parseFloat(budget);
  const underMin = price != null && !isNaN(budgetN) && budgetN < p.minOrderKg * price;

  const mail = (subject: string) =>
    `mailto:${CONTACT.email}?subject=${encodeURIComponent(`${subject}: ${p.name} (${p.sku})`)}&body=${encodeURIComponent(
      `Hello,\n\nI'm interested in "${p.name}" (SKU ${p.sku}) from ${p.vendor}.\n\nQuantity: ${qty} kg\n\nThanks,\n`,
    )}`;

  return (
    <div className="mk-modal" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="mk-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="mk-modal-title" tabIndex={-1} ref={ref}>
        <header className="mk-modal__head">
          <div>
            <p className="mk-modal__kicker">
              {p.category} · {p.vendor}
            </p>
            <h2 id="mk-modal-title">{p.name}</h2>
          </div>
          <button className="mk-modal__close" onClick={onClose} aria-label="Close">
            <Close />
          </button>
        </header>

        <div className="mk-modal__body">
          <Thumb product={p} className="mk-modal__img" lazy={false} />
          {certs.length > 0 && (
            <div className="mk-modal__certs">
              <h3 className="mk-label">Certificates</h3>
              <ul className="mk-certs">
                {certs.map((c) => (
                  <li key={c.slug}>
                    <img src={c.icon} alt="" width={42} height={42} />
                    {c.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mk-modal__info">
            <dl className="mk-specs">
              <div>
                <dt>SKU</dt>
                <dd>{p.sku}</dd>
              </div>
              <div>
                <dt>Available</dt>
                <dd>{formatQty(p.qtyKg)}</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>{formatPrice(price)}</dd>
              </div>
              <div>
                <dt>Minimum order</dt>
                <dd>{formatQty(p.minOrderKg)}</dd>
              </div>
              <div>
                <dt>Vendor</dt>
                <dd>{p.vendor}</dd>
              </div>
              <div>
                <dt>Materials</dt>
                <dd>{p.materials.join(", ")}</dd>
              </div>
            </dl>
            <p className="mk-modal__desc">{p.description}</p>
            <hr />

            <div className="mk-buy">
              <div className={`mk-buy__fields${price == null ? " mk-buy__fields--single" : ""}`}>
                <div className="mk-buy__field">
                  <p className="mk-label">
                    Quantity<span className="mk-label__unit"> (kg)</span>
                  </p>
                  <QtyStepper value={qty} min={p.minOrderKg} max={p.qtyKg} onChange={(v) => { setQty(v); setBudget(""); }} label="Quantity" />
                </div>
                {price != null && (
                  <label className="mk-buy__field">
                    <span className="mk-label">Or set a budget</span>
                    <span className="mk-affix mk-buy__budget">
                      <span>£</span>
                      <input inputMode="decimal" placeholder="e.g. 2,000" value={budget} onChange={(e) => onBudget(e.target.value)} aria-label="Budget in pounds" />
                    </span>
                  </label>
                )}
              </div>
              {price != null ? (
                <div className="mk-buy__est" aria-live="polite">
                  <div>
                    <p className="mk-label">Estimated price</p>
                    <span>
                      {qty.toLocaleString("en-GB")} kg × {formatGBP(price)}/kg
                    </span>
                  </div>
                  <strong>{formatGBP(qty * price)}</strong>
                </div>
              ) : (
                <div className="mk-info" role="note">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M12 11v6M12 7.5v.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <p>
                    Price on enquiry. {p.vendor} prices this material per order, depending on quantity and lot. Add it to your cart or enquire
                    by email and we’ll come back with a quote.
                  </p>
                </div>
              )}
              <p className="mk-buy__note">
                {underMin
                  ? `Budget is under the minimum order (${formatGBP(p.minOrderKg * price!)} for ${p.minOrderKg} kg).`
                  : `Min. order ${p.minOrderKg} kg · ${p.qtyKg.toLocaleString("en-GB")} kg available`}
              </p>
              <button
                className="mk-btn mk-btn--primary mk-btn--block"
                onClick={() => {
                  addToCart(p.id, qty);
                  onClose();
                  setPanel("cart");
                }}
              >
                <Cart /> Add {qty.toLocaleString("en-GB")} kg to cart
              </button>
            </div>

            <div className="mk-modal__row">
              <button className={`mk-btn mk-btn--beige${wished ? " is-on" : ""}`} aria-pressed={wished} onClick={() => toggleWishlist(p.id)}>
                <Heart filled={wished} /> {wished ? "In wishlist" : "Add to wishlist"}
              </button>
              <ProjectPicker product={p} qty={qty} variant="button" />
            </div>
            <hr />
            <div className="mk-modal__row">
              <a className="mk-btn mk-btn--primary" href={mail("Sample request")}>
                Order Sample
              </a>
              <a className="mk-btn mk-btn--beige" href={mail("Enquiry")}>
                Enquire with Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
