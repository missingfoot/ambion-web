"use client";

import { formatPrice, formatQty, type Product } from "@/lib/marketplace";
import { useMarket } from "./store";
import { Heart, PlusCircle } from "./icons";

/* eslint-disable @next/next/no-img-element */

export default function ProductCard({
  product: p,
  view,
  onOpen,
}: {
  product: Product;
  view: "card" | "list";
  onOpen: (p: Product) => void;
}) {
  const { wishlist, projects, toggleWishlist, toggleProject, addToCart } = useMarket();
  const wished = wishlist.includes(p.id);
  const inProject = projects.includes(p.id);
  const enquire = p.pricePerKg == null;

  const cta = enquire ? (
    <button className="mk-btn mk-btn--beige mk-card__cta" onClick={() => onOpen(p)}>
      Contact vendor
    </button>
  ) : (
    <button className="mk-btn mk-btn--beige mk-card__cta" onClick={() => addToCart(p.id, p.minOrderKg)}>
      Add to Cart
    </button>
  );

  const meta = (
    <dl className="mk-meta">
      <div>
        <dt>Qty</dt>
        <dd>{formatQty(p.qtyKg)}</dd>
      </div>
      <div>
        <dt>Price</dt>
        <dd>{formatPrice(p.pricePerKg)}</dd>
      </div>
    </dl>
  );

  if (view === "list") {
    return (
      <article className="mk-row">
        <button className="mk-row__img" onClick={() => onOpen(p)} aria-label={`View ${p.name}`}>
          <img src={p.img} alt="" loading="lazy" />
        </button>
        <h3 className="mk-row__name">
          <button onClick={() => onOpen(p)}>{p.name}</button>
        </h3>
        {meta}
        <button
          className={`mk-icon-btn${wished ? " is-on" : ""}`}
          aria-pressed={wished}
          aria-label={wished ? "Remove from wish list" : "Add to wish list"}
          onClick={() => toggleWishlist(p.id)}
        >
          <Heart filled={wished} />
        </button>
        <button
          className={`mk-icon-btn${inProject ? " is-on" : ""}`}
          aria-pressed={inProject}
          aria-label={inProject ? "Remove from project" : "Add to project"}
          onClick={() => toggleProject(p.id)}
        >
          <PlusCircle filled={inProject} />
        </button>
        {cta}
      </article>
    );
  }

  return (
    <article className="mk-card">
      <button className="mk-card__img" onClick={() => onOpen(p)} aria-label={`View ${p.name}`}>
        <img src={p.img} alt="" loading="lazy" />
      </button>
      <button
        className={`mk-card__wish${wished ? " is-on" : ""}`}
        aria-pressed={wished}
        aria-label={wished ? "Remove from wish list" : "Add to wish list"}
        onClick={() => toggleWishlist(p.id)}
      >
        <Heart size={20} filled={wished} />
      </button>
      <div className="mk-card__body">
        <h3 className="mk-card__name">
          <button onClick={() => onOpen(p)}>{p.name}</button>
        </h3>
        {meta}
        {cta}
      </div>
    </article>
  );
}
