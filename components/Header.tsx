"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MARKETPLACE_URL, PRODUCT_CATEGORIES } from "@/lib/content";
import { ChevronDown, MenuIcon } from "./Icons";

type Props = {
  /** "light" = beige home header; "dark" = forest-green inner-page header. */
  variant?: "light" | "dark";
};

export default function Header({ variant = "dark" }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const ddRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) setDdOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDdOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const close = () => {
    setMenuOpen(false);
    setDdOpen(false);
  };

  const logo = variant === "light" ? "/img/logo-circularsource.svg" : "/img/logo-circularsource-white.svg";

  return (
    <header className={`site-header site-header--${variant}${menuOpen ? " is-open" : ""}`}>
      <div className="container site-header__inner">
        <Link href="/" className="site-header__logo" onClick={close} aria-label="AMBIO-N CircularSource home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="AMBIO-N CircularSource" width={307} height={42} />
        </Link>

        <button
          className="site-header__toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <MenuIcon open={menuOpen} />
        </button>

        <nav id="site-nav" className="site-nav" aria-label="Main">
          <ul className="site-nav__list">
            {variant === "light" ? (
              <li className="site-nav__demo">
                <Link className="btn btn--outline" href="/#contact" onClick={close}>
                  Request a Demo
                </Link>
              </li>
            ) : (
              <li>
                <Link className="site-nav__link" href="/#how-it-works" onClick={close}>
                  How it works
                </Link>
              </li>
            )}
            <li className={`site-nav__dd${ddOpen ? " is-open" : ""}`} ref={ddRef}>
              <button className="site-nav__link" aria-expanded={ddOpen} onClick={() => setDdOpen((v) => !v)}>
                Products &amp; Services <ChevronDown />
              </button>
              <ul className="dropdown">
                {PRODUCT_CATEGORIES.map((c) => (
                  <li key={c}>
                    <Link href={`${MARKETPLACE_URL}?category=${encodeURIComponent(c)}`} onClick={close}>
                      {c}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link className="site-nav__link" href="/case-studies/" onClick={close}>
                Case Studies
              </Link>
            </li>
            <li>
              <Link className="site-nav__link" href="/about/" onClick={close}>
                About us
              </Link>
            </li>
            <li>
              <Link className="site-nav__link" href="#contact" onClick={close}>
                Get in touch
              </Link>
            </li>
            <li>
              <Link className="site-nav__link" href={MARKETPLACE_URL} onClick={close}>
                Login
              </Link>
            </li>
            <li className="site-nav__register">
              <Link className={`btn ${variant === "light" ? "btn--primary" : "btn--white"}`} href="#contact" onClick={close}>
                Register
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
