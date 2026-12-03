"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Product } from "@/lib/marketplace";
import { useMarket } from "./store";
import { Check, Close, PlusCircle } from "./icons";

// "Save to project" — Pinterest-board style picker opened from the + button.

export default function ProjectPicker({
  product: p,
  qty,
  variant = "icon",
}: {
  product: Product;
  /** Quantity to save with (defaults to the minimum order). */
  qty?: number;
  variant?: "icon" | "button" | "overlay";
}) {
  const { projects, projectsWith, toggleInProject, createProject, openProject } = useMarket();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [pos, setPos] = useState<React.CSSProperties>({});
  const btn = useRef<HTMLButtonElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const saved = projectsWith(p.id);
  const inAny = saved.length > 0;
  const line = { id: p.id, qty: qty ?? p.minOrderKg };

  useLayoutEffect(() => {
    if (!open || !btn.current) return;
    const r = btn.current.getBoundingClientRect();
    const W = 300;
    const left = Math.min(Math.max(8, r.right - W), window.innerWidth - W - 8);
    setPos(window.innerHeight - r.bottom < 360 ? { left, bottom: window.innerHeight - r.top + 6 } : { left, top: r.bottom + 6 });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      const t = e.target as Node;
      if (!pop.current?.contains(t) && !btn.current?.contains(t)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setOpen(false);
        btn.current?.focus();
      }
    };
    // Ignore the scroll that can follow the opening tap (e.g. scroll-into-view).
    const openedAt = performance.now();
    const onScroll = (e: Event) => {
      if (performance.now() - openedAt < 300) return;
      if (!pop.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, [open]);

  const create = () => {
    if (!name.trim()) return;
    createProject(name, line);
    setName("");
  };

  const label = inAny ? `Saved to ${saved.length} project${saved.length > 1 ? "s" : ""}` : "Add to project";

  return (
    <>
      <button
        ref={btn}
        className={
          variant === "button"
            ? `mk-btn mk-btn--beige${inAny ? " is-on" : ""}`
            : variant === "overlay"
              ? `mk-card__fab${inAny ? " is-on" : ""}`
              : `mk-icon-btn${inAny ? " is-on" : ""}`
        }
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={variant === "button" ? undefined : `${label}: ${p.name}`}
        onClick={() => setOpen((v) => !v)}
      >
        <PlusCircle size={variant === "overlay" ? 20 : 24} filled={inAny} />
        {variant === "button" && label}
      </button>
      {open &&
        createPortal(
          <>
            <div className="mk-pop__scrim" aria-hidden="true" onClick={() => setOpen(false)} />
            <div className="mk-pop" role="dialog" aria-label="Save to project" ref={pop} style={pos}>
              <div className="mk-pop__head">
                <p className="mk-pop__title">Save to project</p>
                <button
                  type="button"
                  className="mk-pop__close"
                  aria-label="Close"
                  onClick={() => {
                    setOpen(false);
                    btn.current?.focus();
                  }}
                >
                  <Close />
                </button>
              </div>
              {projects.length > 0 ? (
                <ul className="mk-pop__list">
                  {projects.map((pr) => {
                    const on = pr.items.some((l) => l.id === p.id);
                    return (
                      <li key={pr.id}>
                        <button className={`mk-pop__item${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => toggleInProject(pr.id, line)}>
                          <span className="mk-pop__check" aria-hidden="true">
                            <Check />
                          </span>
                          <span className="mk-pop__name">{pr.name}</span>
                          <span className="mk-pop__count">{pr.items.length}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mk-pop__empty">Group materials into projects, like boards. Each project keeps its own quantities so you can order it in one go.</p>
              )}
              <form
                className="mk-pop__new"
                onSubmit={(e) => {
                  e.preventDefault();
                  create();
                }}
              >
                <input className="mk-input mk-input--sm" placeholder="New project name" value={name} onChange={(e) => setName(e.target.value)} aria-label="New project name" />
                <button className="mk-btn mk-btn--primary" type="submit" disabled={!name.trim()}>
                  Create
                </button>
              </form>
              {projects.length > 0 && (
                <button
                  className="mk-btn mk-btn--beige mk-pop__view"
                  onClick={() => {
                    setOpen(false);
                    openProject(saved[0]?.id ?? null);
                  }}
                >
                  {inAny ? "Open project" : "View all projects"}
                </button>
              )}
            </div>
          </>,
          document.body,
        )}
    </>
  );
}
