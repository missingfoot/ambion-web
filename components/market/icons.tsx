type P = { size?: number; className?: string };
const base = (size: number) => ({ width: size, height: size, "aria-hidden": true as const, fill: "none" });

export const Heart = ({ size = 24, filled = false, className }: P & { filled?: boolean }) => (
  <svg {...base(size)} viewBox="0 0 24 24" className={className}>
    <path
      d="M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.8 3.9 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.7 1.1-1.6 2.7-2.7 4.7-2.7 3.4 0 5.7 3.3 4.5 6.7-1.7 4.7-9.2 9.3-9.2 9.3z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      fill={filled ? "currentColor" : "none"}
    />
  </svg>
);

export const PlusCircle = ({ size = 24, filled = false, className }: P & { filled?: boolean }) => (
  <svg {...base(size)} viewBox="0 0 24 24" className={className}>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" fill={filled ? "currentColor" : "none"} />
    {filled ? (
      <path d="M7.5 12.2l3 3 6-6.2" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M12 7.5v9M7.5 12h9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    )}
  </svg>
);

export const Cart = ({ size = 20, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden className={className}>
    <path
      d="M1 2h2.6l.6 2.4M4.2 4.4L6 11.6h9.6l2.2-7.2H4.2z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="7" cy="15.6" r="1.6" fill="currentColor" />
    <circle cx="14.6" cy="15.6" r="1.6" fill="currentColor" />
  </svg>
);

export const Close = ({ size = 24, className }: P) => (
  <svg {...base(size)} viewBox="0 0 24 24" className={className}>
    <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const SmallX = ({ size = 12, className }: P) => (
  <svg {...base(size)} viewBox="0 0 12 12" className={className}>
    <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const Caret = ({ size = 24, up = false, className }: P & { up?: boolean }) => (
  <svg {...base(size)} viewBox="0 0 24 24" className={className} style={{ transform: up ? "rotate(180deg)" : undefined, transition: "transform .2s" }}>
    <path d="M7.5 10l4.5 4.5 4.5-4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const GridIcon = ({ size = 22, className }: P) => (
  <svg {...base(size)} viewBox="0 0 22 22" className={className}>
    <rect x="1" y="1" width="8" height="8" stroke="currentColor" strokeWidth="1.8" />
    <rect x="13" y="1" width="8" height="8" stroke="currentColor" strokeWidth="1.8" />
    <rect x="1" y="13" width="8" height="8" stroke="currentColor" strokeWidth="1.8" />
    <rect x="13" y="13" width="8" height="8" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export const ListIcon = ({ size = 22, className }: P) => (
  <svg {...base(size)} viewBox="0 0 22 22" className={className}>
    <rect x="1" y="1" width="20" height="20" stroke="currentColor" strokeWidth="1.8" />
    <path d="M1 7.7h20M1 14.3h20" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export const Check = ({ size = 14, className }: P) => (
  <svg {...base(size)} viewBox="0 0 14 14" className={className}>
    <path d="M2.5 7.2l3 3 6-6.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const FilterIcon = ({ size = 18, className }: P) => (
  <svg {...base(size)} viewBox="0 0 18 18" className={className}>
    <path d="M2 4h14M4.5 9h9M7 14h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const Boards = ({ size = 20, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden className={className} fill="currentColor">
    <rect x="1.5" y="1.5" width="7.5" height="10" rx="1.5" />
    <rect x="11" y="1.5" width="7.5" height="6" rx="1.5" />
    <rect x="1.5" y="13.5" width="7.5" height="5" rx="1.5" />
    <rect x="11" y="9.5" width="7.5" height="9" rx="1.5" />
  </svg>
);

export const ArrowLeft = ({ size = 24, className }: P) => (
  <svg {...base(size)} viewBox="0 0 24 24" className={className}>
    <path d="M21 12L3 12L3.5 12" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="square" />
    <path d="M10 19L3 12L10 5" stroke="currentColor" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="square" />
  </svg>
);

export const Search = ({ size = 24, className }: P) => (
  <svg {...base(size)} viewBox="0 0 24 24" className={className}>
    <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M15.5 15.5L20.5 20.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const Store = ({ size = 24, className }: P) => (
  <svg {...base(size)} viewBox="0 0 24 24" className={className}>
    <path d="M4 9.5V20h16V9.5M3 9.5l1.6-5h14.8l1.6 5H3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M9.5 20v-5.5h5V20" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);
