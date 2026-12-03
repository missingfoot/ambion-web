"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PRODUCTS, VENDORS } from "@/lib/marketplace";
import EmptyState from "./EmptyState";
import { Store } from "./icons";

export default function SupplierDirectory() {
  const [q, setQ] = useState("");
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    PRODUCTS.forEach((p) => (c[p.vendor] = (c[p.vendor] ?? 0) + 1));
    return c;
  }, []);
  const list = VENDORS.filter((v) => v.toLowerCase().includes(q.toLowerCase())).sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));

  // Group alphabetically.
  const groups = list.reduce<Record<string, string[]>>((acc, v) => {
    const k = /[a-z]/i.test(v[0]) ? v[0].toUpperCase() : "#";
    (acc[k] ||= []).push(v);
    return acc;
  }, {});

  return (
    <div className="mk-dir">
      <header className="mk-dir__head">
        <div>
          <h1>Supplier Directory</h1>
          <p>{VENDORS.length} accredited mills, makers and vendors of sustainable and circular materials.</p>
        </div>
        <input className="mk-input" type="search" placeholder="Filter vendors..." value={q} onChange={(e) => setQ(e.target.value)} aria-label="Filter vendors" />
      </header>
      {list.length === 0 && (
        <EmptyState
          icon={<Store size={28} />}
          title={`No vendors match “${q}”`}
          actions={
            <button className="mk-btn mk-btn--beige" onClick={() => setQ("")}>
              Clear search
            </button>
          }
        >
          Check the spelling, or try part of the name.
        </EmptyState>
      )}
      {Object.entries(groups).map(([letter, vendors]) => (
        <section key={letter} className="mk-dir__group" aria-label={letter}>
          <h2>{letter}</h2>
          <ul>
            {vendors.map((v) => (
              <li key={v}>
                <Link href={`/marketplace/?vendor=${encodeURIComponent(v)}`} className="mk-vendor">
                  <span className="mk-vendor__avatar" aria-hidden="true">
                    {v.replace(/[^a-z0-9]/gi, "").slice(0, 2).toUpperCase()}
                  </span>
                  <span className="mk-vendor__name">{v}</span>
                  <span className="mk-vendor__count">
                    {counts[v] ? `${counts[v]} ${counts[v] === 1 ? "material" : "materials"}` : "View"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
