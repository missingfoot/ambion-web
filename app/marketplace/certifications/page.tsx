import type { Metadata } from "next";
import Link from "next/link";
import { CERTIFICATES, PRODUCTS } from "@/lib/marketplace";

/* eslint-disable @next/next/no-img-element */

export const metadata: Metadata = { title: "Certification Directory" };

export default function CertificationsPage() {
  return (
    <div className="mk-dir">
      <header className="mk-dir__head">
        <div>
          <h1>Certification Directory</h1>
          <p>Every material in the library is tagged with the certificates and claims it carries. Choose one to browse matching materials.</p>
        </div>
      </header>
      <ul className="mk-cert-grid">
        {CERTIFICATES.map((c) => {
          const n = PRODUCTS.filter((p) => p.certificates.includes(c.slug)).length;
          return (
            <li key={c.slug}>
              <Link className="mk-cert" href={`/marketplace/?certificate=${c.slug}`}>
                <img src={c.icon} alt="" width={64} height={64} />
                <h2>{c.name}</h2>
                <p>{c.description}</p>
                <span className="mk-cert__count">
                  {n} {n === 1 ? "material" : "materials"} →
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
