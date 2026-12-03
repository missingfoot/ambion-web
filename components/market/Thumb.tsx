import { kindOf, type Product } from "@/lib/marketplace";

/* eslint-disable @next/next/no-img-element */

// Product image, or a generated pattern swatch for sample products that have no photo.

const PALETTE: Record<string, [string, string]> = {
  ecru: ["#efe6d2", "#d9ccb0"],
  natural: ["#e8dcc4", "#cdbb98"],
  undyed: ["#f1ebdd", "#d8cdb6"],
  indigo: ["#3d4f7a", "#26345a"],
  charcoal: ["#56585a", "#3b3d3f"],
  sage: ["#b0c1ac", "#8fa48a"],
  rust: ["#b8643e", "#8f4627"],
  ochre: ["#d3a447", "#ad8130"],
  forest: ["#2f5d4a", "#1d4233"],
  sand: ["#dcc9a6", "#bfa983"],
  blush: ["#e6c0b4", "#c99d90"],
  navy: ["#2d3a58", "#1d2740"],
};
const FALLBACK: [string, string][] = [
  ["#c9d6c3", "#a3b59c"],
  ["#e2d6bf", "#c4b393"],
  ["#d6c4a8", "#b29c7b"],
  ["#bfcfc9", "#94aba2"],
];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function Swatch({ product: p }: { product: Product }) {
  const h = hash(p.id);
  const word = Object.keys(PALETTE).find((k) => p.name.toLowerCase().includes(k));
  const [bg, fg] = word ? PALETTE[word] : FALLBACK[h % FALLBACK.length];
  const kind = kindOf(p.materials[0]);
  const id = `sw${h}`;
  const rot = (h % 4) * 15;

  let pattern;
  switch (kind) {
    case "yarn":
      pattern = (
        <pattern id={id} width="40" height="40" patternUnits="userSpaceOnUse">
          {[18, 13, 8, 3].map((r) => (
            <circle key={r} cx="20" cy="20" r={r} fill="none" stroke={fg} strokeWidth="2" />
          ))}
        </pattern>
      );
      break;
    case "fabric":
      pattern = (
        <pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform={`rotate(${rot})`}>
          <rect width="6" height="6" fill={fg} opacity="0.55" />
          <rect x="6" y="6" width="6" height="6" fill={fg} opacity="0.55" />
        </pattern>
      );
      break;
    case "leather":
      pattern = (
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="5" r="1.4" fill={fg} />
          <circle cx="12" cy="11" r="1.1" fill={fg} />
          <circle cx="10" cy="3" r="0.8" fill={fg} />
        </pattern>
      );
      break;
    case "pack":
      pattern = (
        <pattern id={id} width="48" height="48" patternUnits="userSpaceOnUse">
          <rect x="8" y="8" width="32" height="32" rx="6" fill="none" stroke={fg} strokeWidth="3" />
        </pattern>
      );
      break;
    case "paper":
      pattern = (
        <pattern id={id} width="30" height="30" patternUnits="userSpaceOnUse" patternTransform={`rotate(${rot + 10})`}>
          <rect width="30" height="30" fill="none" stroke={fg} strokeWidth="1" />
        </pattern>
      );
      break;
    case "waste":
      pattern = (
        <pattern id={id} width="60" height="60" patternUnits="userSpaceOnUse" patternTransform={`rotate(${rot})`}>
          <rect x="4" y="6" width="22" height="9" fill={fg} />
          <rect x="32" y="22" width="24" height="7" fill={fg} opacity="0.7" />
          <rect x="10" y="38" width="18" height="12" fill={fg} opacity="0.5" />
        </pattern>
      );
      break;
    default:
      pattern = (
        <pattern id={id} width="40" height="20" patternUnits="userSpaceOnUse" patternTransform={`rotate(${rot})`}>
          <path d="M0 10 Q10 0 20 10 T40 10" fill="none" stroke={fg} strokeWidth="2" />
        </pattern>
      );
  }

  return (
    <svg className="mk-swatch" viewBox="0 0 240 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>{pattern}</defs>
      <rect width="240" height="240" fill={bg} />
      <rect width="240" height="240" fill={`url(#${id})`} />
    </svg>
  );
}

export default function Thumb({ product, className, lazy = true }: { product: Product; className?: string; lazy?: boolean }) {
  return product.img ? (
    <img className={className} src={product.img} alt="" loading={lazy ? "lazy" : undefined} />
  ) : (
    <span className={`mk-thumb ${className ?? ""}`}>
      <Swatch product={product} />
    </span>
  );
}
