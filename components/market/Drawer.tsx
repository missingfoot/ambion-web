"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PRODUCTS, formatGBP, formatPrice, type Product } from "@/lib/marketplace";
import { CONTACT } from "@/lib/content";
import { useMarket, type Line, type Project } from "./store";
import { Boards, Cart, Close, Heart, PlusCircle } from "./icons";
import EmptyState from "./EmptyState";
import QtyStepper from "./QtyStepper";
import Thumb from "./Thumb";
import useScrollLock from "./useScrollLock";

const byId = (id: string) => PRODUCTS.find((p) => p.id === id);

function BrowseButton({ label = "Browse materials", primary = true }: { label?: string; primary?: boolean }) {
  const { setPanel, openProject } = useMarket();
  return (
    <Link
      href="/marketplace/"
      className={`mk-btn ${primary ? "mk-btn--primary" : "mk-btn--beige"}`}
      onClick={() => {
        openProject(null);
        setPanel(null);
      }}
    >
      {label}
    </Link>
  );
}

function totals(lines: Line[]) {
  let total = 0;
  let enquire = 0;
  let kg = 0;
  for (const l of lines) {
    const p = byId(l.id);
    if (!p) continue;
    kg += l.qty;
    if (p.pricePerKg == null) enquire++;
    else total += p.pricePerKg * l.qty;
  }
  return { total, enquire, kg };
}

function procurementHref(title: string, lines: Line[]) {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(
    "Hello,\n\nI would like to procure the following materials:\n\n" +
      lines.map((l) => `- ${byId(l.id)?.name} (${byId(l.id)?.sku}): ${l.qty} kg`).join("\n") +
      "\n\nThanks,\n",
  )}`;
}

function OpenLink({ p, children, className }: { p: Product; children: React.ReactNode; className?: string }) {
  const { openProduct } = useMarket();
  return (
    <button className={`mk-open ${className ?? ""}`} onClick={() => openProduct(p.id)} aria-label={className ? `View ${p.name}` : undefined}>
      {children}
    </button>
  );
}

function LineItem({ p, qty, onQty, onRemove }: { p: Product; qty: number; onQty: (n: number) => void; onRemove: () => void }) {
  return (
    <li className="mk-line">
      <OpenLink p={p} className="mk-open--img">
        <Thumb product={p} className="mk-line__img" />
      </OpenLink>
      <div className="mk-line__body">
        <p className="mk-drawer__name">
          <OpenLink p={p}>{p.name}</OpenLink>
        </p>
        <p className="mk-drawer__meta">
          {formatPrice(p.pricePerKg)} · {p.vendor}
        </p>
        <div className="mk-line__qty">
          <QtyStepper value={qty} min={p.minOrderKg} max={p.qtyKg} onChange={onQty} label={`Quantity for ${p.name}`} size="sm" />
          <strong>{p.pricePerKg != null ? formatGBP(p.pricePerKg * qty) : "On enquiry"}</strong>
        </div>
        <button className="mk-link" onClick={onRemove}>
          Remove
        </button>
      </div>
    </li>
  );
}

function Summary({ lines, children }: { lines: Line[]; children: React.ReactNode }) {
  const t = totals(lines);
  return (
    <footer className="mk-drawer__foot">
      {lines.length > 0 && (
        <p>
          <span>
            Estimated total <small>({t.kg.toLocaleString("en-GB")} kg)</small>
          </span>
          <strong>{formatGBP(t.total)}</strong>
        </p>
      )}
      {t.enquire > 0 && (
        <p className="mk-drawer__note">
          Plus {t.enquire} “enquire within” item{t.enquire > 1 ? "s" : ""}, priced by the vendor.
        </p>
      )}
      {children}
    </footer>
  );
}

function ProjectList() {
  const { projects, openProject, createProject } = useMarket();
  const [name, setName] = useState("");
  return (
    <>
      <form
        className="mk-pop__new mk-drawer__new"
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          openProject(createProject(name));
          setName("");
        }}
      >
        <input className="mk-input mk-input--sm" placeholder="New project name" value={name} onChange={(e) => setName(e.target.value)} aria-label="New project name" />
        <button className="mk-btn mk-btn--primary" type="submit" disabled={!name.trim()}>
          Create
        </button>
      </form>
      {projects.length === 0 ? (
        <EmptyState icon={<Boards size={28} />} title="No projects yet" actions={<BrowseButton primary={false} />}>
          Projects work like boards. Name one above, or tap + on any material to start one. Each project keeps its own quantities, so you can buy it all in one go.
        </EmptyState>
      ) : (
        <ul className="mk-projects">
          {projects.map((pr) => {
            const t = totals(pr.items);
            const covers = pr.items.slice(0, 4).map((l) => byId(l.id)).filter(Boolean) as Product[];
            return (
              <li key={pr.id}>
                <button className="mk-project-row" onClick={() => openProject(pr.id)}>
                  <span className={`mk-board__covers mk-board__covers--${Math.max(1, covers.length)}`}>
                    {covers.length ? covers.map((p) => <Thumb key={p.id} product={p} />) : <span className="mk-board__blank" />}
                  </span>
                  <span className="mk-project-row__text">
                    <span className="mk-board__name">{pr.name}</span>
                    <span className="mk-board__meta">
                      {pr.items.length} material{pr.items.length === 1 ? "" : "s"}
                      {t.total > 0 && ` · ${formatGBP(t.total)}`}
                    </span>
                  </span>
                  <span className="mk-project-row__chev" aria-hidden="true">
                    ›
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

function ProjectDetail({ project: pr }: { project: Project }) {
  const { renameProject, deleteProject, setProjectQty, removeFromProject, addLinesToCart, setPanel } = useMarket();
  const [name, setName] = useState(pr.name);
  const [confirm, setConfirm] = useState(false);
  useEffect(() => setName(pr.name), [pr.name]);
  const lines = pr.items.filter((l) => byId(l.id));
  const priced = lines.filter((l) => byId(l.id)?.pricePerKg != null);

  return (
    <>
      <div className="mk-project__head">
        <label className="mk-project__name">
          <span className="mk-label">Project name</span>
          <input className="mk-input" value={name} onChange={(e) => setName(e.target.value)} onBlur={() => renameProject(pr.id, name)} onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()} />
        </label>
      </div>
      {lines.length === 0 ? (
        <EmptyState icon={<PlusCircle size={28} />} title="Nothing in this project yet" actions={<BrowseButton />}>
          Tap + on any material and choose “{pr.name}” to add it here.
        </EmptyState>
      ) : (
        <ul className="mk-drawer__list">
          {lines.map((l) => (
            <LineItem key={l.id} p={byId(l.id)!} qty={l.qty} onQty={(q) => setProjectQty(pr.id, l.id, q)} onRemove={() => removeFromProject(pr.id, l.id)} />
          ))}
        </ul>
      )}
      <Summary lines={lines}>
        {lines.length > 0 && (
          <>
            <div className="mk-drawer__actions">
              <button
                className="mk-btn mk-btn--primary"
                disabled={lines.length === 0 || priced.length < lines.length}
                title={priced.length < lines.length ? "Some items are priced on enquiry" : undefined}
                onClick={() => {
                  addLinesToCart(priced);
                  setPanel("cart");
                }}
              >
                Buy all · add to cart
              </button>
              <a className={`mk-btn mk-btn--beige${lines.length ? "" : " is-disabled"}`} href={lines.length ? procurementHref(`Procurement request: ${pr.name}`, lines) : undefined}>
                Request quote
              </a>
            </div>
            {priced.length > 0 && priced.length < lines.length && (
              <button
                className="mk-link mk-drawer__priced"
                onClick={() => {
                  addLinesToCart(priced);
                  setPanel("cart");
                }}
              >
                {`Add ${priced.length} priced item${priced.length > 1 ? "s" : ""} to cart`}
              </button>
            )}
          </>
        )}
        {confirm ? (
          <p className="mk-drawer__note">
            Delete “{pr.name}”?{" "}
            <button className="mk-link" onClick={() => deleteProject(pr.id)}>
              Delete
            </button>{" "}
            <button className="mk-link" onClick={() => setConfirm(false)}>
              Cancel
            </button>
          </p>
        ) : (
          <button className="mk-link mk-drawer__danger" onClick={() => setConfirm(true)}>
            Delete project
          </button>
        )}
      </Summary>
    </>
  );
}

export default function Drawer() {
  const { panel, setPanel, openProject, wishlist, projects, activeProject, cart, toggleWishlist, setCartQty, removeFromCart, addToCart } = useMarket();
  useScrollLock(!!panel);

  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panel, setPanel]);

  if (!panel) return null;
  const project = panel === "projects" ? projects.find((p) => p.id === activeProject) : undefined;
  const title = panel === "wishlist" ? "Wish List" : panel === "cart" ? "Cart" : project ? "Project" : "Projects";
  const cartLines = cart.filter((l) => byId(l.id));
  const wished = wishlist.map(byId).filter(Boolean) as Product[];

  return (
    <div className="mk-drawer" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && setPanel(null)}>
      <aside className="mk-drawer__panel" role="dialog" aria-modal="true" aria-label={title}>
        <header className="mk-drawer__head">
          {project ? (
            <button className="mk-back" onClick={() => openProject(null)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              All projects
            </button>
          ) : (
            <h2>{title}</h2>
          )}
          <button className="mk-icon-btn" onClick={() => setPanel(null)} aria-label="Close">
            <Close />
          </button>
        </header>

        <div className="mk-drawer__scroll">
          {panel === "projects" && (project ? <ProjectDetail project={project} /> : <ProjectList />)}

          {panel === "wishlist" &&
            (wished.length === 0 ? (
              <EmptyState icon={<Heart size={28} />} title="Your wish list is empty" actions={<BrowseButton />}>
                Tap the heart on any material to keep it here for later.
              </EmptyState>
            ) : (
              <ul className="mk-drawer__list">
                {wished.map((p) => (
                  <li key={p.id} className="mk-line">
                    <OpenLink p={p} className="mk-open--img">
                      <Thumb product={p} className="mk-line__img" />
                    </OpenLink>
                    <div className="mk-line__body">
                      <p className="mk-drawer__name">
                        <OpenLink p={p}>{p.name}</OpenLink>
                      </p>
                      <p className="mk-drawer__meta">
                        {formatPrice(p.pricePerKg)} · {p.vendor}
                      </p>
                      <div className="mk-drawer__links">
                        <button className="mk-link" onClick={() => addToCart(p.id, p.minOrderKg)}>
                          Add to cart
                        </button>
                        <button className="mk-link" onClick={() => toggleWishlist(p.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ))}

          {panel === "cart" &&
            (cartLines.length === 0 ? (
              <EmptyState
                icon={<Cart size={28} />}
                title="Your cart is empty"
                actions={
                  <>
                    <BrowseButton />
                    {wishlist.length > 0 && (
                      <button className="mk-btn mk-btn--beige" onClick={() => setPanel("wishlist")}>
                        View wish list ({wishlist.length})
                      </button>
                    )}
                  </>
                }
              >
                Add materials from the library at the quantity you need, then request procurement in one go.
              </EmptyState>
            ) : (
              <ul className="mk-drawer__list">
                {cartLines.map((l) => (
                  <LineItem key={l.id} p={byId(l.id)!} qty={l.qty} onQty={(q) => setCartQty(l.id, q)} onRemove={() => removeFromCart(l.id)} />
                ))}
              </ul>
            ))}
        </div>

        {panel === "cart" && cartLines.length > 0 && (
          <Summary lines={cartLines}>
            <a className="mk-btn mk-btn--primary" href={procurementHref("Procurement request", cartLines)}>
              Request procurement
            </a>
          </Summary>
        )}
      </aside>
    </div>
  );
}
