"use client";

import { Children, ReactNode, useEffect, useRef, useState } from "react";

/**
 * A grid on desktop that becomes a swipeable, snap-scrolling carousel with
 * pagination dots on small screens (matching the mobile Figma designs).
 */
export default function Carousel({
  children,
  className = "",
  dots = "dark",
  label,
}: {
  children: ReactNode;
  className?: string;
  dots?: "dark" | "light";
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const kids = Array.from(el.children) as HTMLElement[];
      const center = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      kids.forEach((k, i) => {
        const d = Math.abs(k.offsetLeft + k.offsetWidth / 2 - center);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => {
    const el = ref.current;
    const kid = el?.children[i] as HTMLElement | undefined;
    if (el && kid) el.scrollTo({ left: kid.offsetLeft - (el.clientWidth - kid.offsetWidth) / 2, behavior: "smooth" });
  };

  return (
    <div className="carousel">
      <div className={`carousel__track ${className}`} ref={ref} role="list" aria-label={label}>
        {items.map((c, i) => (
          <div role="listitem" className="carousel__item" key={i}>
            {c}
          </div>
        ))}
      </div>
      <div className={`carousel__dots carousel__dots--${dots}`}>
        {items.map((_, i) => (
          <button
            key={i}
            aria-label={`Show item ${i + 1}`}
            aria-current={i === active}
            className={i === active ? "is-active" : ""}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </div>
  );
}
