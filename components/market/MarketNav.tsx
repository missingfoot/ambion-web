"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useMarket } from "./store";
import { Cart, Heart } from "./icons";
import { MenuIcon } from "../Icons";

const LINKS = [
  { href: "/marketplace/", label: "Materials Library" },
  { href: "/marketplace/suppliers/", label: "Supplier Directory" },
  { href: "/marketplace/certifications/", label: "Certification Directory" },
];

export default function MarketNav() {
  const path = usePathname();
  const { wishlist, cart, projects, setPanel } = useMarket();
  const [open, setOpen] = useState(false);
  const cartCount = cart.length;

  return (
    <header className={`mk-nav${open ? " is-open" : ""}`}>
      <Link href="/marketplace/" className="mk-nav__brand">
        CircularSource
      </Link>
      <nav className="mk-nav__links" aria-label="Marketplace">
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`mk-nav__link${path === l.href ? " is-active" : ""}`}
            aria-current={path === l.href ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </Link>
        ))}
        <span className="mk-nav__sep" aria-hidden="true" />
        <button className="mk-nav__link" onClick={() => { setPanel("projects"); setOpen(false); }}>
          Projects{projects.length > 0 && <span className="mk-badge mk-badge--soft">{projects.length}</span>}
        </button>
        <Link href="/" className="mk-nav__link mk-nav__back" onClick={() => setOpen(false)}>
          ← AMBIO-N home
        </Link>
      </nav>
      <div className="mk-nav__actions">
        <button className="mk-nav__link mk-nav__icon-link" onClick={() => setPanel("wishlist")} aria-label={`Wish list, ${wishlist.length} items`}>
          <Heart size={18} filled /> <span className="mk-nav__label">Wish List</span>
          <span className="mk-badge">{wishlist.length}</span>
        </button>
        <button className="mk-nav__link mk-nav__icon-link" onClick={() => setPanel("cart")} aria-label={`Cart, ${cartCount} items`}>
          <Cart size={18} /> <span className="mk-nav__label">Cart</span>
          <span className="mk-badge">{cartCount}</span>
        </button>
        <span className="mk-nav__sep" aria-hidden="true" />
        <Link className="btn btn--primary mk-nav__login" href="/#contact">
          Log in
        </Link>
        <button className="mk-nav__toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <MenuIcon open={open} />
        </button>
      </div>
    </header>
  );
}
