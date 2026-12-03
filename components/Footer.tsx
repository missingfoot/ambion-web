import Link from "next/link";
import { MARKETPLACE_URL, PARTNERS, SOCIAL, SUPPLIER_DIRECTORY_URL } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo-white.svg" alt="AMBIO-N" width={208} height={42} />
          <p>Source sustainable and circular material to improve the environmental footprint of end-products.</p>
          <ul className="social">
            {SOCIAL.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.icon} alt="" width={61} height={61} />
                </a>
              </li>
            ))}
          </ul>
          <p className="site-footer__legal">
            <span>© AMBIO-N {new Date().getFullYear()}</span>
            <Link href="/privacy-policy/">Privacy Policy</Link>
          </p>
        </div>

        <div className="site-footer__links">
          <div>
            <h2 className="eyebrow eyebrow--sage">Our partners</h2>
            <ul>
              {PARTNERS.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow eyebrow--sage">Quick links</h2>
            <ul>
              <li><Link href="/#how-it-works">How it works</Link></li>
              <li><Link href={SUPPLIER_DIRECTORY_URL}>Supplier Directory</Link></li>
              <li><Link href={MARKETPLACE_URL}>Materials library</Link></li>
              <li><Link href="/about/">About us</Link></li>
              <li><Link href="#contact">Get in touch</Link></li>
              <li><Link href={MARKETPLACE_URL}>Login</Link></li>
              <li><Link href="#contact">Register</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
