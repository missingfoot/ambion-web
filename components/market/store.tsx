"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";

// Wish list, cart and projects for the marketplace, kept in localStorage
// (there is no account backend in this static restore).
//
// Projects work like boards: a material can be saved into any number of
// projects, each with its own quantities, so every project is its own cart.

export type Line = { id: string; qty: number };
export type Project = { id: string; name: string; items: Line[]; created: number };
export type Panel = "wishlist" | "cart" | "projects" | null;

type Store = {
  wishlist: string[];
  cart: Line[];
  projects: Project[];
  panel: Panel;
  /** Project open in the Projects panel (null = list of projects). */
  activeProject: string | null;
  /** Product open in the detail modal. */
  product: string | null;
  openProduct: (id: string | null) => void;
  setPanel: (p: Panel) => void;
  openProject: (id: string | null) => void;
  toggleWishlist: (id: string) => void;
  addToCart: (id: string, qty: number) => void;
  addLinesToCart: (lines: Line[]) => void;
  setCartQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  createProject: (name: string, first?: Line) => string;
  renameProject: (pid: string, name: string) => void;
  deleteProject: (pid: string) => void;
  toggleInProject: (pid: string, line: Line) => void;
  setProjectQty: (pid: string, id: string, qty: number) => void;
  removeFromProject: (pid: string, id: string) => void;
  projectsWith: (id: string) => Project[];
};

const Ctx = createContext<Store | null>(null);
const KEY = "circularsource:v2";
const OLD_KEY = "circularsource:v1";

const uid = () => Math.random().toString(36).slice(2, 10);

function mergeLine(lines: Line[], add: Line) {
  const hit = lines.find((l) => l.id === add.id);
  return hit ? lines.map((l) => (l.id === add.id ? { ...l, qty: l.qty + add.qty } : l)) : [...lines, add];
}

export function MarketProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<Line[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [panel, setPanelState] = useState<Panel>(null);
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [product, openProduct] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "null");
      if (s) {
        if (Array.isArray(s.wishlist)) setWishlist(s.wishlist);
        if (Array.isArray(s.cart)) setCart(s.cart);
        if (Array.isArray(s.projects)) setProjects(s.projects);
      } else {
        // Migrate v1: projects was a flat list of product ids.
        const o = JSON.parse(localStorage.getItem(OLD_KEY) || "{}");
        if (Array.isArray(o.wishlist)) setWishlist(o.wishlist);
        if (Array.isArray(o.cart)) setCart(o.cart);
        if (Array.isArray(o.projects) && o.projects.length)
          setProjects([{ id: uid(), name: "My project", created: Date.now(), items: o.projects.map((id: string) => ({ id, qty: 100 })) }]);
      }
    } catch {
      /* ignore corrupt storage */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify({ wishlist, cart, projects }));
  }, [wishlist, cart, projects, loaded]);

  const setPanel = useCallback((p: Panel) => {
    setPanelState(p);
    if (p !== "projects") setActiveProject(null);
  }, []);
  const openProject = useCallback((id: string | null) => {
    setActiveProject(id);
    setPanelState("projects");
  }, []);

  const toggleWishlist = useCallback((id: string) => setWishlist((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id])), []);
  const addToCart = useCallback((id: string, qty: number) => setCart((c) => mergeLine(c, { id, qty })), []);
  const addLinesToCart = useCallback((lines: Line[]) => setCart((c) => lines.reduce(mergeLine, c)), []);
  const setCartQty = useCallback((id: string, qty: number) => setCart((c) => c.map((l) => (l.id === id ? { ...l, qty: Math.max(1, qty) } : l))), []);
  const removeFromCart = useCallback((id: string) => setCart((c) => c.filter((l) => l.id !== id)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const updateProject = (pid: string, fn: (p: Project) => Project) => setProjects((ps) => ps.map((p) => (p.id === pid ? fn(p) : p)));

  const createProject = useCallback((name: string, first?: Line) => {
    const id = uid();
    setProjects((ps) => [...ps, { id, name: name.trim() || "Untitled project", created: Date.now(), items: first ? [first] : [] }]);
    return id;
  }, []);
  const renameProject = useCallback((pid: string, name: string) => updateProject(pid, (p) => ({ ...p, name: name.trim() || p.name })), []);
  const deleteProject = useCallback((pid: string) => {
    setProjects((ps) => ps.filter((p) => p.id !== pid));
    setActiveProject((a) => (a === pid ? null : a));
  }, []);
  const toggleInProject = useCallback(
    (pid: string, line: Line) =>
      updateProject(pid, (p) => ({
        ...p,
        items: p.items.some((l) => l.id === line.id) ? p.items.filter((l) => l.id !== line.id) : [...p.items, line],
      })),
    [],
  );
  const setProjectQty = useCallback(
    (pid: string, id: string, qty: number) => updateProject(pid, (p) => ({ ...p, items: p.items.map((l) => (l.id === id ? { ...l, qty } : l)) })),
    [],
  );
  const removeFromProject = useCallback((pid: string, id: string) => updateProject(pid, (p) => ({ ...p, items: p.items.filter((l) => l.id !== id) })), []);
  const projectsWith = useCallback((id: string) => projects.filter((p) => p.items.some((l) => l.id === id)), [projects]);

  const value = useMemo(
    () => ({
      wishlist, cart, projects, panel, activeProject, product, openProduct, setPanel, openProject, toggleWishlist, addToCart, addLinesToCart, setCartQty,
      removeFromCart, clearCart, createProject, renameProject, deleteProject, toggleInProject, setProjectQty, removeFromProject, projectsWith,
    }),
    [wishlist, cart, projects, panel, activeProject, product, setPanel, openProject, toggleWishlist, addToCart, addLinesToCart, setCartQty,
      removeFromCart, clearCart, createProject, renameProject, deleteProject, toggleInProject, setProjectQty, removeFromProject, projectsWith],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useMarket() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useMarket must be used inside <MarketProvider>");
  return s;
}
