"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { PRODUCTS, type Product } from "@/lib/marketplace";
import Filters, { chipsFor, EMPTY, type FilterState } from "./Filters";
import ProductCard from "./ProductCard";
import { useMarket } from "./store";
import { Close, FilterIcon, GridIcon, ListIcon, Search, SmallX } from "./icons";
import EmptyState from "./EmptyState";
import useScrollLock from "./useScrollLock";

const PAGE = 48;

const LIST_KEYS = ["categories", "certificates", "materials", "vendors"] as const;
const PARAM: Record<(typeof LIST_KEYS)[number], string> = {
  categories: "category",
  certificates: "certificate",
  materials: "material",
  vendors: "vendor",
};

function readUrl(): { f: FilterState; product: string | null; view: "card" | "list" } {
  const sp = new URLSearchParams(window.location.search);
  const f: FilterState = { ...EMPTY, q: sp.get("q") ?? "" };
  for (const k of LIST_KEYS) f[k] = sp.getAll(PARAM[k]);
  f.minPrice = sp.get("minPrice") ?? "";
  f.maxPrice = sp.get("maxPrice") ?? "";
  f.minQty = sp.get("minQty") ?? "";
  f.maxQty = sp.get("maxQty") ?? "";
  return { f, product: sp.get("product"), view: sp.get("view") === "card" ? "card" : "list" };
}

function writeUrl(f: FilterState, product: string | null, view: "card" | "list") {
  const sp = new URLSearchParams();
  if (f.q) sp.set("q", f.q);
  for (const k of LIST_KEYS) f[k].forEach((v) => sp.append(PARAM[k], v));
  (["minPrice", "maxPrice", "minQty", "maxQty"] as const).forEach((k) => f[k] && sp.set(k, f[k]));
  if (view === "card") sp.set("view", "card");
  if (product) sp.set("product", product);
  const qs = sp.toString();
  window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
}

function matches(p: Product, f: FilterState, skip?: (typeof LIST_KEYS)[number]) {
  const q = f.q.toLowerCase();
  if (q) {
    const hay = [p.name, p.sku, p.vendor, ...p.materials, ...(f.inDesc ? [p.description] : [])].join(" ").toLowerCase();
    if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
  }
  if (skip !== "categories" && f.categories.length && !f.categories.includes(p.category)) return false;
  if (skip !== "certificates" && f.certificates.length && !f.certificates.every((c) => p.certificates.includes(c))) return false;
  if (skip !== "materials" && f.materials.length && !f.materials.some((m) => p.materials.includes(m))) return false;
  if (skip !== "vendors" && f.vendors.length && !f.vendors.includes(p.vendor)) return false;
  const minP = parseFloat(f.minPrice);
  const maxP = parseFloat(f.maxPrice);
  if (!isNaN(minP) || !isNaN(maxP)) {
    if (p.pricePerKg == null) return false; // "Enquire within" has no price to compare
    if (!isNaN(minP) && p.pricePerKg < minP) return false;
    if (!isNaN(maxP) && p.pricePerKg > maxP) return false;
  }
  const minQ = parseInt(f.minQty);
  const maxQ = parseInt(f.maxQty);
  if (!isNaN(minQ) && p.qtyKg < minQ) return false;
  if (!isNaN(maxQ) && p.minOrderKg > maxQ) return false;
  return true;
}

export default function MaterialsLibrary() {
  const [f, setF] = useState<FilterState>(EMPTY);
  const [view, setView] = useState<"card" | "list">("list");
  const { product: openId, openProduct: setOpenId } = useMarket();
  const [ready, setReady] = useState(false);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  useScrollLock(mobileFilters);
  useEffect(() => {
    if (!mobileFilters) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileFilters(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileFilters]);

  useEffect(() => {
    const u = readUrl();
    setF(u.f);
    setView(u.view);
    setOpenId(u.product);
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) writeUrl(f, openId, view);
  }, [f, openId, view, ready]);

  const results = useMemo(() => PRODUCTS.filter((p) => matches(p, f)), [f]);
  useEffect(() => setLimit(PAGE), [f]);

  // Facet counts: how many products each option would match given the other filters.
  const counts = useMemo(() => {
    const out = { categories: {}, certificates: {}, materials: {}, vendors: {} } as Record<(typeof LIST_KEYS)[number], Record<string, number>>;
    for (const k of LIST_KEYS) {
      for (const p of PRODUCTS.filter((x) => matches(x, f, k))) {
        const vals = k === "categories" ? [p.category] : k === "vendors" ? [p.vendor] : k === "certificates" ? p.certificates : p.materials;
        vals.forEach((v) => (out[k][v] = (out[k][v] ?? 0) + 1));
      }
    }
    return out;
  }, [f]);

  const chips = chipsFor(f);
  const onOpen = useCallback((p: Product) => setOpenId(p.id), [setOpenId]);

  return (
    <div className="mk-page">
      {mobileFilters && <div className="mk-sidebar__scrim" aria-hidden="true" onClick={() => setMobileFilters(false)} />}
      <aside className={`mk-sidebar${mobileFilters ? " is-open" : ""}`} aria-label="Filters">
        <div className="mk-sidebar__mobile-head">
          <h2>Filters</h2>
          <button className="mk-icon-btn" onClick={() => setMobileFilters(false)} aria-label="Close filters">
            <Close />
          </button>
        </div>
        <div className="mk-sidebar__scroll">
          <Filters f={f} set={setF} counts={counts} />
        </div>
        <div className={`mk-sidebar__foot${chips.length ? "" : " mk-sidebar__foot--empty"}`}>
          {chips.length > 0 && (
            <button className="mk-btn mk-btn--primary mk-btn--block mk-sidebar__clear" onClick={() => setF({ ...EMPTY, inDesc: f.inDesc })}>
            <SmallX /> Clear all filters
          </button>
          )}
          <button className="mk-btn mk-btn--beige mk-btn--block mk-sidebar__done" onClick={() => setMobileFilters(false)}>
            Show {results.length} {results.length === 1 ? "material" : "materials"}
          </button>
        </div>
      </aside>

      <section className="mk-results" aria-labelledby="mk-results-title">
        <header className="mk-results__head">
          <div className="mk-results__title">
            <h1 id="mk-results-title">{chips.length ? "Matching materials" : "All Materials"}</h1>
            <p className="mk-results__summary">
              <strong>
                {results.length} {results.length === 1 ? "material" : "materials"}
              </strong>
              {chips.length > 0 && <span className="mk-results__chips"> · {chips.map((c) => c.label).join(" · ")}</span>}
            </p>
          </div>
          <div className="mk-results__tools">
            <div className="mk-views" role="group" aria-label="Layout">
              <button className={view === "card" ? "is-active" : ""} aria-pressed={view === "card"} aria-label="Card view" onClick={() => setView("card")}>
                <GridIcon /> <span>Card view</span>
              </button>
              <button className={view === "list" ? "is-active" : ""} aria-pressed={view === "list"} aria-label="List view" onClick={() => setView("list")}>
                <ListIcon /> <span>List view</span>
              </button>
            </div>
            <button className="mk-btn mk-btn--primary mk-filters-btn" onClick={() => setMobileFilters(true)}>
              <FilterIcon /> Filters{chips.length > 0 && <span className="mk-filters-btn__n">{chips.length}</span>}
            </button>
          </div>
        </header>

        {chips.length > 0 && (
          <div className="mk-applied" aria-label="Applied filters">
            <ul className="mk-chips">
              {chips.map((c) => (
                <li key={c.key}>
                  <button className="mk-chip" onClick={() => setF(c.clear(f))} aria-label={`Remove filter ${c.label}`}>
                    <span className="mk-chip__label">{c.label}</span> <SmallX />
                  </button>
                </li>
              ))}
            </ul>
            <button className="mk-link" onClick={() => setF({ ...EMPTY, inDesc: f.inDesc })}>
              Clear all
            </button>
          </div>
        )}

        {results.length === 0 ? (
          <EmptyState
            icon={<Search size={28} />}
            title={f.q ? `No materials match “${f.q}”` : "No materials match these filters"}
            actions={
              <>
                {chips.length > 1 && (
                  <button className="mk-btn mk-btn--beige" onClick={() => setF(chips[chips.length - 1].clear(f))}>
                    Remove “{chips[chips.length - 1].label}”
                  </button>
                )}
                <button className="mk-btn mk-btn--primary" onClick={() => setF({ ...EMPTY, inDesc: f.inDesc })}>
                  Clear all filters
                </button>
              </>
            }
          >
            Try fewer filters, a wider price or quantity range, or a different search term.
          </EmptyState>
        ) : (
          <div className={view === "card" ? "mk-grid" : "mk-rows"}>
            {results.slice(0, limit).map((p) => (
              <ProductCard key={p.id} product={p} view={view} onOpen={onOpen} />
            ))}
          </div>
        )}
        {results.length > limit ? (
          <div className="mk-more">
            <p>
              Showing {limit} of {results.length}
            </p>
            <button className="mk-btn mk-btn--beige" onClick={() => setLimit((n) => n + PAGE)}>
              Show more materials
            </button>
          </div>
        ) : (
          results.length > 0 && <p className="mk-end">You’ve viewed all {chips.length ? "matching " : ""}materials</p>
        )}
      </section>

    </div>
  );
}
