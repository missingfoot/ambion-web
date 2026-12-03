"use client";

import { ReactNode, useEffect, useState } from "react";
import { CATEGORIES, CERTIFICATES, MATERIALS, VENDORS } from "@/lib/marketplace";
import { Caret, Check, SmallX } from "./icons";

/* eslint-disable @next/next/no-img-element */

export type FilterState = {
  q: string;
  inDesc: boolean;
  categories: string[];
  certificates: string[];
  materials: string[];
  vendors: string[];
  minPrice: string;
  maxPrice: string;
  minQty: string;
  maxQty: string;
};

export const EMPTY: FilterState = {
  q: "",
  inDesc: true,
  categories: [],
  certificates: [],
  materials: [],
  vendors: [],
  minPrice: "",
  maxPrice: "",
  minQty: "",
  maxQty: "",
};

export type Chip = { key: string; label: string; clear: (f: FilterState) => FilterState };

export function chipsFor(f: FilterState): Chip[] {
  const chips: Chip[] = [];
  if (f.q) chips.push({ key: "q", label: `“${f.q}”`, clear: (s) => ({ ...s, q: "" }) });
  f.categories.forEach((c) => chips.push({ key: "c" + c, label: c, clear: (s) => ({ ...s, categories: s.categories.filter((x) => x !== c) }) }));
  if (f.minPrice) chips.push({ key: "minP", label: `From £${f.minPrice}/kg`, clear: (s) => ({ ...s, minPrice: "" }) });
  if (f.maxPrice) chips.push({ key: "maxP", label: `Up to £${f.maxPrice}/kg`, clear: (s) => ({ ...s, maxPrice: "" }) });
  if (f.minQty) chips.push({ key: "minQ", label: `Min ${f.minQty} kg`, clear: (s) => ({ ...s, minQty: "" }) });
  if (f.maxQty) chips.push({ key: "maxQ", label: `Max ${f.maxQty} kg`, clear: (s) => ({ ...s, maxQty: "" }) });
  f.certificates.forEach((c) =>
    chips.push({
      key: "z" + c,
      label: CERTIFICATES.find((x) => x.slug === c)?.name ?? c,
      clear: (s) => ({ ...s, certificates: s.certificates.filter((x) => x !== c) }),
    }),
  );
  f.materials.forEach((m) => chips.push({ key: "m" + m, label: m, clear: (s) => ({ ...s, materials: s.materials.filter((x) => x !== m) }) }));
  f.vendors.forEach((v) => chips.push({ key: "v" + v, label: v, clear: (s) => ({ ...s, vendors: s.vendors.filter((x) => x !== v) }) }));
  return chips;
}

function Group({
  title,
  count = 0,
  onClear,
  defaultOpen = true,
  children,
}: {
  title: string;
  count?: number;
  onClear?: () => void;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="mk-group">
      <div className="mk-group__head">
        <button className="mk-group__toggle" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span>{title}</span>
          <Caret up={open} />
        </button>
        {count > 0 && onClear && (
          <button className="mk-count" onClick={onClear} aria-label={`Clear ${title} filters`}>
            {count} <SmallX size={9} />
          </button>
        )}
      </div>
      {open && <div className="mk-group__body">{children}</div>}
    </section>
  );
}

function CheckItem({ checked, onChange, children, count }: { checked: boolean; onChange: () => void; children: ReactNode; count?: number }) {
  return (
    <label className={`mk-check${count === 0 && !checked ? " is-empty" : ""}`}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="mk-check__box" aria-hidden="true">
        <Check />
      </span>
      <span className="mk-check__label">{children}</span>
      {count !== undefined && <span className="mk-check__count">{count}</span>}
    </label>
  );
}

function SearchableList({
  options,
  selected,
  onToggle,
  placeholder,
  counts,
  initial = 11,
}: {
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
  placeholder: string;
  counts: Record<string, number>;
  initial?: number;
}) {
  const [q, setQ] = useState("");
  const [all, setAll] = useState(false);
  const filtered = options.filter((o) => o.toLowerCase().includes(q.toLowerCase()));
  // Selected and in-stock options float to the top.
  const sorted = [...filtered].sort((a, b) => Number(selected.includes(b)) - Number(selected.includes(a)) || (counts[b] ?? 0) - (counts[a] ?? 0));
  const shown = all || q ? sorted : sorted.slice(0, initial);
  return (
    <>
      <input className="mk-input mk-input--sm" placeholder={placeholder} value={q} onChange={(e) => setQ(e.target.value)} aria-label={placeholder} />
      <div className="mk-list">
        {shown.map((o) => (
          <CheckItem key={o} checked={selected.includes(o)} onChange={() => onToggle(o)} count={counts[o] ?? 0}>
            {o}
          </CheckItem>
        ))}
        {shown.length === 0 && <p className="mk-muted">No matches</p>}
      </div>
      {!q && sorted.length > initial && (
        <button className="mk-link" onClick={() => setAll((v) => !v)}>
          {all ? "Show less" : `Show more (${sorted.length - initial})`}
        </button>
      )}
    </>
  );
}

export default function Filters({
  f,
  set,
  counts,
}: {
  f: FilterState;
  set: (f: FilterState) => void;
  counts: { categories: Record<string, number>; certificates: Record<string, number>; materials: Record<string, number>; vendors: Record<string, number> };
}) {
  const [draft, setDraft] = useState(f.q);
  useEffect(() => setDraft(f.q), [f.q]);
  const chips = chipsFor(f);
  const tog = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  return (
    <div className="mk-filters">
      <section className="mk-filters__search">
        <h2>Search &amp; Filter</h2>
        <form
          className="mk-search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            set({ ...f, q: draft.trim() });
          }}
        >
          <input className="mk-input" placeholder="Search products..." value={draft} onChange={(e) => setDraft(e.target.value)} aria-label="Search products" />
          <button className="mk-btn mk-btn--primary" type="submit">
            Search
          </button>
        </form>
        <CheckItem checked={f.inDesc} onChange={() => set({ ...f, inDesc: !f.inDesc })}>
          Search product descriptions
        </CheckItem>
      </section>

      {chips.length > 0 && (
        <Group title="Applied Filters">
          <ul className="mk-chips">
            {chips.map((c) => (
              <li key={c.key}>
                <button
                  className="mk-chip"
                  onClick={() => {
                    const next = c.clear(f);
                    if (c.key === "q") setDraft("");
                    set(next);
                  }}
                  aria-label={`Remove filter ${c.label}`}
                >
                  {c.label} <SmallX />
                </button>
              </li>
            ))}
          </ul>
        </Group>
      )}

      <Group title="Category" count={f.categories.length} onClear={() => set({ ...f, categories: [] })}>
        <div className="mk-list">
          {CATEGORIES.map((c) => (
            <CheckItem key={c} checked={f.categories.includes(c)} onChange={() => set({ ...f, categories: tog(f.categories, c) })} count={counts.categories[c] ?? 0}>
              {c}
            </CheckItem>
          ))}
        </div>
      </Group>

      <Group title="Price" count={Number(!!f.minPrice) + Number(!!f.maxPrice)} onClear={() => set({ ...f, minPrice: "", maxPrice: "" })}>
        <div className="mk-range">
          <label className="mk-affix">
            <span>£</span>
            <input inputMode="decimal" placeholder="Min price" value={f.minPrice} onChange={(e) => set({ ...f, minPrice: e.target.value.replace(/[^\d.]/g, "") })} aria-label="Minimum price per kg" />
            <span>/kg</span>
          </label>
          <label className="mk-affix">
            <span>£</span>
            <input inputMode="decimal" placeholder="Max price" value={f.maxPrice} onChange={(e) => set({ ...f, maxPrice: e.target.value.replace(/[^\d.]/g, "") })} aria-label="Maximum price per kg" />
            <span>/kg</span>
          </label>
        </div>
      </Group>

      <Group title="Quantity" count={Number(!!f.minQty) + Number(!!f.maxQty)} onClear={() => set({ ...f, minQty: "", maxQty: "" })}>
        <div className="mk-range mk-range--row">
          <input className="mk-input" inputMode="numeric" placeholder="Min quantity" value={f.minQty} onChange={(e) => set({ ...f, minQty: e.target.value.replace(/\D/g, "") })} aria-label="Minimum quantity in kg" />
          <input className="mk-input" inputMode="numeric" placeholder="Max quantity" value={f.maxQty} onChange={(e) => set({ ...f, maxQty: e.target.value.replace(/\D/g, "") })} aria-label="Maximum quantity in kg" />
        </div>
      </Group>

      <Group title="Certificates" count={f.certificates.length} onClear={() => set({ ...f, certificates: [] })}>
        <div className="mk-list mk-list--certs">
          {CERTIFICATES.map((c) => (
            <CheckItem key={c.slug} checked={f.certificates.includes(c.slug)} onChange={() => set({ ...f, certificates: tog(f.certificates, c.slug) })} count={counts.certificates[c.slug] ?? 0}>
              <img src={c.icon} alt="" width={28} height={28} />
              {c.name}
            </CheckItem>
          ))}
        </div>
      </Group>

      <Group title="Materials" count={f.materials.length} onClear={() => set({ ...f, materials: [] })} defaultOpen={false}>
        <SearchableList options={MATERIALS} selected={f.materials} onToggle={(v) => set({ ...f, materials: tog(f.materials, v) })} placeholder="Filter materials..." counts={counts.materials} />
      </Group>

      <Group title="Vendors" count={f.vendors.length} onClear={() => set({ ...f, vendors: [] })} defaultOpen={false}>
        <SearchableList options={VENDORS} selected={f.vendors} onToggle={(v) => set({ ...f, vendors: tog(f.vendors, v) })} placeholder="Filter vendors..." counts={counts.vendors} />
      </Group>
    </div>
  );
}
