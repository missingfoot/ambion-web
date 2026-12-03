"use client";

import { formatPrice, formatQty, type Product } from "@/lib/marketplace";
import { useMarket } from "./store";
import { Heart } from "./icons";
import ProjectPicker from "./ProjectPicker";
import Thumb from "./Thumb";

export default function ProductCard({
  product: p,
  view,
  onOpen,
}: {
  product: Product;
  view: "card" | "list";
  onOpen: (p: Product) => void;
}) {
  const { wishlist, toggleWishlist, addToCart, setPanel } = useMarket();
  const wished = wishlist.includes(p.id);
  const enquire = p.pricePerKg == null;

  const cta = enquire ? (
    <button className="mk-btn mk-btn--beige mk-card__cta" onClick={() => onOpen(p)}>
      Contact vendor
    </button>
  ) : (
    <button
      className="mk-btn mk-btn--beige mk-card__cta"
      onClick={() => {
        addToCart(p.id, p.minOrderKg);
        setPanel("cart");
      }}
    >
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

  const wish = (cls: string, size?: number) => (
    <button
      className={`${cls}${wished ? " is-on" : ""}`}
      aria-pressed={wished}
      aria-label={wished ? `Remove ${p.name} from wish list` : `Add ${p.name} to wish list`}
      onClick={() => toggleWishlist(p.id)}
    >
      <Heart size={size} filled={wished} />
    </button>
  );

  if (view === "list") {
    return (
      <article className="mk-row">
        <button className="mk-row__img" onClick={() => onOpen(p)} aria-label={`View ${p.name}`}>
          <Thumb product={p} />
        </button>
        <div className="mk-row__main">
          <h3 className="mk-row__name">
            <button onClick={() => onOpen(p)}>{p.name}</button>
          </h3>
          <p className="mk-row__vendor">{p.vendor}</p>
        </div>
        {meta}
        <div className="mk-row__actions">
          {wish("mk-icon-btn")}
          <ProjectPicker product={p} />
          {cta}
        </div>
      </article>
    );
  }

  return (
    <article className="mk-card">
      <button className="mk-card__img" onClick={() => onOpen(p)} aria-label={`View ${p.name}`}>
        <Thumb product={p} />
      </button>
      <div className="mk-card__fabs">
        {wish("mk-card__fab", 20)}
        <ProjectPicker product={p} variant="overlay" />
      </div>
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
