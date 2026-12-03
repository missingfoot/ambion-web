"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";

// Wish list, cart and project lists for the marketplace, kept in localStorage
// (there is no account backend in this static restore).

type CartLine = { id: string; qty: number };
export type Panel = "wishlist" | "cart" | "projects" | null;

type Store = {
  wishlist: string[];
  cart: CartLine[];
  projects: string[];
  panel: Panel;
  setPanel: (p: Panel) => void;
  toggleWishlist: (id: string) => void;
  toggleProject: (id: string) => void;
  addToCart: (id: string, qty: number) => void;
  setCartQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
};

const Ctx = createContext<Store | null>(null);
const KEY = "circularsource:v1";

export function MarketProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [projects, setProjects] = useState<string[]>([]);
  const [panel, setPanel] = useState<Panel>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (Array.isArray(s.wishlist)) setWishlist(s.wishlist);
      if (Array.isArray(s.cart)) setCart(s.cart);
      if (Array.isArray(s.projects)) setProjects(s.projects);
    } catch {
      /* ignore corrupt storage */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify({ wishlist, cart, projects }));
  }, [wishlist, cart, projects, loaded]);

  const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const toggleWishlist = useCallback((id: string) => setWishlist((l) => toggle(l, id)), []);
  const toggleProject = useCallback((id: string) => setProjects((l) => toggle(l, id)), []);
  const addToCart = useCallback(
    (id: string, qty: number) =>
      setCart((c) => {
        const line = c.find((l) => l.id === id);
        return line ? c.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l)) : [...c, { id, qty }];
      }),
    [],
  );
  const setCartQty = useCallback(
    (id: string, qty: number) => setCart((c) => c.map((l) => (l.id === id ? { ...l, qty: Math.max(1, qty) } : l))),
    [],
  );
  const removeFromCart = useCallback((id: string) => setCart((c) => c.filter((l) => l.id !== id)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const value = useMemo(
    () => ({ wishlist, cart, projects, panel, setPanel, toggleWishlist, toggleProject, addToCart, setCartQty, removeFromCart, clearCart }),
    [wishlist, cart, projects, panel, toggleWishlist, toggleProject, addToCart, setCartQty, removeFromCart, clearCart],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useMarket() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useMarket must be used inside <MarketProvider>");
  return s;
}
