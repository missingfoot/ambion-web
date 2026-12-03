"use client";

import { useEffect, useRef, useState } from "react";
import { CERTIFICATES, formatPrice, formatQty, type Product } from "@/lib/marketplace";
import { CONTACT } from "@/lib/content";
import { useMarket } from "./store";
import { Cart, Close, Heart, PlusCircle } from "./icons";

/* eslint-disable @next/next/no-img-element */

export default function ProductModal({ product: p, onClose }: { product: Product; onClose: () => void }) {
  const { wishlist, projects, toggleWishlist, toggleProject, addToCart, setPanel } = useMarket();
  const [qty, setQty] = useState(p.minOrderKg);
  const ref = useRef<HTMLDivElement>(null);
  const wished = wishlist.includes(p.id);
  const inProject = projects.includes(p.id);
  const certs = CERTIFICATES.filter((c) => p.certificates.includes(c.slug));

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [onClose]);

  const mail = (subject: string) =>
    `mailto:${CONTACT.email}?subject=${encodeURIComponent(`${subject}: ${p.name} (${p.sku})`)}&body=${encodeURIComponent(
      `Hello,\n\nI'm interested in "${p.name}" (SKU ${p.sku}) from ${p.vendor}.\n\nQuantity: ${qty} kg\n\nThanks,\n`,
    )}`;

  return (
    <div className="mk-modal" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="mk-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="mk-modal-title" tabIndex={-1} ref={ref}>
        <button className="mk-modal__close" onClick={onClose} aria-label="Close">
          <Close />
        </button>
        <img className="mk-modal__img" src={p.img} alt={p.name} />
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
          <h2 id="mk-modal-title">{p.name}</h2>
          <dl className="mk-specs">
            <div>
              <dt>SKU</dt>
              <dd>{p.sku}</dd>
            </div>
            <div>
              <dt>Qty</dt>
              <dd>{formatQty(p.qtyKg)}</dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>{formatPrice(p.pricePerKg)}</dd>
            </div>
            <div>
              <dt>Vendor</dt>
              <dd>{p.vendor}</dd>
            </div>
          </dl>
          <p className="mk-modal__desc">{p.description}</p>
          <hr />
          <p>This product has a minimum quantity of {p.minOrderKg}</p>
          <div className="mk-modal__buy">
            <label className="sr-only" htmlFor="mk-qty">
              Quantity (kg)
            </label>
            <input
              id="mk-qty"
              type="number"
              min={p.minOrderKg}
              max={p.qtyKg}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
            />
            <button
              className="mk-btn mk-btn--primary"
              disabled={qty < p.minOrderKg || qty > p.qtyKg}
              onClick={() => {
                addToCart(p.id, qty);
                onClose();
                setPanel("cart");
              }}
            >
              <Cart /> Add to cart
            </button>
          </div>
          <div className="mk-modal__row">
            <button className={`mk-btn mk-btn--beige${wished ? " is-on" : ""}`} aria-pressed={wished} onClick={() => toggleWishlist(p.id)}>
              <Heart filled={wished} /> {wished ? "In wishlist" : "Add to wishlist"}
            </button>
            <button className={`mk-btn mk-btn--beige${inProject ? " is-on" : ""}`} aria-pressed={inProject} onClick={() => toggleProject(p.id)}>
              <PlusCircle filled={inProject} /> {inProject ? "In project" : "Add to project"}
            </button>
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
  );
}
