import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import CountUp from "@/components/CountUp";
import Carousel from "@/components/Carousel";
import PostCard from "@/components/PostCard";
import VideoPlayer from "@/components/VideoPlayer";
import { ArrowForward, PlayCircle, SearchIcon } from "@/components/Icons";
import {
  AUDIENCES,
  BENEFITS,
  MARKETPLACE_URL,
  MATERIAL_CATEGORIES,
  POSTS,
  PRESS_LOGOS,
  STATS,
  STEPS,
  VENDOR_LOGOS,
} from "@/lib/content";

/* eslint-disable @next/next/no-img-element */

// Optical sizing: give every logo roughly the same visual area, so wide wordmarks
// and compact marks read at a similar size. Solid filled blocks look heavier, so shrink them a bit.
const optical = (w: number, h: number, area: number, solid?: boolean) => Math.round(Math.sqrt(area / (w / h)) * (solid ? 0.82 : 1));

const AUDIENCE_ICONS = {
  brands: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M5 8h14l-1 12H6L5 8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 10V6.5a3 3 0 016 0V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  makers: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M3 20V10l5 3V10l5 3V10l5 3V4h3v16H3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M7 17h2M12 17h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  recyclers: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M20 12a8 8 0 01-13.7 5.6M4 12a8 8 0 0113.7-5.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 3v4h-4M6 21v-4h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export default function Home() {
  const featured = POSTS.filter((p) =>
    ["new-business-models", "valuing-our-clothes", "circular-economy-white-paper"].includes(p.slug),
  );

  return (
    <>
      <Header variant="light" />
      <main id="main">
        {/* ── Hero ─────────────────────────────────────────── */}
        <section className="hero">
          <div className="container hero__inner">
            <div className="hero__content">
              <h1>Source Low Impact material to improve the sustainability footprint of end-products.</h1>
              <p className="hero__lead">Play your part in reducing environmental impact and report on your progress. Be the change.</p>
              <div className="hero__buttons">
                <a className="btn btn--primary btn--lg" href={MARKETPLACE_URL}>
                  Browse materials <ArrowForward />
                </a>
                <a className="btn btn--primary btn--lg" href="#video">
                  <PlayCircle /> Why AMBIO-N
                </a>
              </div>
            </div>

            <div className="hero__visual">
              <form className="search-bar" action={MARKETPLACE_URL} method="get" role="search">
                <SearchIcon className="search-bar__icon" size={28} />
                <label className="sr-only" htmlFor="hero-search">
                  Search sustainable materials
                </label>
                <input id="hero-search" name="q" placeholder="Search sustainable materials" />
                <button className="btn btn--primary" type="submit">
                  Search
                </button>
              </form>
              <div className="hero__globe" aria-hidden="true">
                <img className="hero__globe-map" src="/img/photos/hero-globe-map.svg" alt="" />
                <img src="/img/photos/hero-globe.png" alt="" />
              </div>
              <img
                className="hero__screen"
                src="/img/photos/hero-marketplace.jpg"
                alt="The CircularSource materials marketplace"
                width={1100}
                height={718}
              />
              <img
                className="hero__co2"
                src="/img/photos/hero-co2.png"
                alt="CO₂ estimates by transport mode for a material order"
                width={598}
                height={384}
              />
            </div>
          </div>
        </section>

        {/* ── Press logos ──────────────────────────────────── */}
        <section className="logo-strip" aria-label="As featured in">
          <div className="container">
            <div className="marquee">
              <ul className="marquee__track">
                {[0, 1].flatMap((copy) =>
                  PRESS_LOGOS.map((l) => (
                    <li key={`${copy}-${l.name}`} aria-hidden={copy === 1 || undefined}>
                      <img src={l.src} alt={copy === 0 ? l.name : ""} width={l.w} height={l.h} style={{ ["--h" as string]: optical(l.w, l.h, 5200) }} loading="lazy" />
                    </li>
                  )),
                )}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Video ────────────────────────────────────────── */}
        <section className="video-section" id="video">
          <div className="container video-section__inner">
            <VideoPlayer title="Join the Materials Revolution" poster="/img/photos/video-cover.jpg" duration="1:39" src="/video/join-the-materials-revolution.mp4" vimeoId="360719955" />
            <div className="video-section__text">
              <h2>Sourcing with AMBIO-N</h2>
              <p>
                Suppliers provide information about certified or reusable materials they want to sell. Buyers can search
                and procure materials to improve the lifecycle assessment of their end product, improving its
                sustainability or circularity.
              </p>
              <p>
                Both suppliers and buyers can explore examples of best practice achieved by industry across their supply
                chains, alongside thought leadership from industry, academic research and government reports.
              </p>
            </div>
          </div>
        </section>

        {/* ── Stats / mission strap ────────────────────────── */}
        <section className="stats" aria-label="Impact">
          <div className="container">
            <Carousel className="stats__grid" label="Impact figures" dots="light">
              {STATS.map((s) => (
                <div className="stat" key={s.label}>
                  <img src={s.icon} alt="" width={40} height={40} />
                  <p className="stat__value">
                    <CountUp to={s.to} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
                  </p>
                  <p className="stat__label">{s.label}</p>
                </div>
              ))}
            </Carousel>
            <div className="stats__about">
              <img src="/img/icons/mark-white.svg" alt="" width={73} height={55} />
              <p>
                A data-driven B2B SaaS platform connecting buyers with accredited suppliers of sustainable and circular
                materials for their supply-chains. Material which improve the traceability and “sustainable” / “circular”
                footprint of the end-consumer products.
              </p>
            </div>
          </div>
        </section>

        {/* ── How it works ─────────────────────────────────── */}
        <section className="how" id="how-it-works">
          <div className="container">
            <div className="section-head section-head--split">
              <div>
                <p className="eyebrow">How AMBIO-N works</p>
                <h2 className="section-head__statement">
                  Let AMBIO-N improve the ESG rating for your supply chain. Source Low Impact material with the team.
                </h2>
              </div>
              <a className="btn btn--primary btn--lg" href="#contact">
                Book a sourcing project
              </a>
            </div>
            <Carousel className="steps" label="How it works">
              {STEPS.map((s) => (
                <div className="step" key={s.label}>
                  <div className="step__icon">
                    <img src={s.icon} alt="" width={60} height={60} />
                  </div>
                  <h3 className="step__label">{s.label}</h3>
                  {s.body.map((b, i) => (
                    <div key={i}>
                      {i > 0 && <p className="step__or">And / or</p>}
                      <p>{b}</p>
                    </div>
                  ))}
                </div>
              ))}
            </Carousel>
          </div>
        </section>

        {/* ── Materials library ────────────────────────────── */}
        <section className="materials" id="materials-library">
          <div className="container">
            <div className="section-head section-head--center">
              <h2>Materials Library</h2>
              <p>
                Search from up to 4000 SKU’s of materials from our materials library. Procure directly from the
                marketplace or be in touch to book in a sourcing project.
              </p>
            </div>
            <Carousel className="categories" label="Material categories">
              {MATERIAL_CATEGORIES.map((c) => (
                <a className="category" href={c.query ? `${MARKETPLACE_URL}?${c.query}` : MARKETPLACE_URL} key={c.img}>
                  <img src={c.img} alt="" loading="lazy" />
                  <span>
                    {c.title[0]}
                    <br />
                    {c.title[1]}
                  </span>
                </a>
              ))}
            </Carousel>
          </div>
        </section>

        {/* ── Get started ──────────────────────────────────── */}
        <section className="get-started">
          <div className="container get-started__grid">
            <div className="plan">
              <p className="eyebrow">Buyers</p>
              <h2>Become a Buyer</h2>
              <p>Book a sourcing project with AMBIO-N (CircularSource)</p>
              <div className="plan__price">
                <strong>*prices vary depending on the size of your organisation.</strong>
              </div>
              <a className="btn btn--primary btn--lg plan__cta" href="#contact">
                Get Started
              </a>
            </div>
            <div className="plan">
              <p className="eyebrow">Suppliers</p>
              <h2>Become a Supplier</h2>
              <p>Let AMBIO-N do the work and find buyers for your materials.</p>
              <div className="plan__price">
                <strong className="plan__amount">from £250 per month</strong>
                <span>+ Stripe transaction fees</span>
              </div>
              <a className="btn btn--primary btn--lg plan__cta" href="#contact">
                Get Started
              </a>
            </div>
          </div>
        </section>

        {/* ── Vendors ──────────────────────────────────────── */}
        <section className="vendors" aria-labelledby="vendors-title">
          <div className="container">
            <h2 className="eyebrow eyebrow--center" id="vendors-title">
              We work with mills &amp; vendors who supply
            </h2>
            <ul className="logo-grid">
              {VENDOR_LOGOS.map((l) => (
                <li key={l.name}>
                  <img src={l.src} alt={l.name} width={l.w} height={l.h} style={{ ["--h" as string]: optical(l.w, l.h, 4200, l.solid) }} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Vision / audiences ───────────────────────────── */}
        <section className="vision">
          <img className="vision__watermark" src="/img/icons/watermark.svg" alt="" aria-hidden="true" />
          <div className="container vision__grid">
            <div className="vision__cards">
              <div className="photo-card" style={{ backgroundImage: "url(/img/photos/vision.jpg)" }}>
                <h2>Our Vision</h2>
                <p>
                  A faster acceleration to a higher sustainable footprint across industry, providing a tool and resources
                  to allow for the circular economy to take effect for a positive future.
                </p>
              </div>
              <div className="photo-card" style={{ backgroundImage: "url(/img/photos/mission.jpg)" }}>
                <h2>Our Mission</h2>
                <p>
                  To connect buyers with sellers aligned with the interest of advancing to more circular business models.
                  Accelerating access to materials that improve the environmental footprint of an end-product.
                </p>
              </div>
            </div>
            <div className="vision__audiences">
              <p className="eyebrow eyebrow--sage">Who is AMBIO-N for?</p>
              <h2>Built for procurement leads and buyers across the supply chain</h2>
              <div className="audiences">
                {AUDIENCES.map((a) => (
                  <article className="audience" key={a.key}>
                    <span className="audience__icon" aria-hidden="true">
                      {AUDIENCE_ICONS[a.key]}
                    </span>
                    <h3>{a.title}</h3>
                    <p className="audience__intro">{a.intro}</p>
                    <ul>
                      {a.points.map((p) => (
                        <li key={p}>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {p}
                        </li>
                      ))}
                    </ul>
                    <a className="audience__cta" href={a.cta.href}>
                      {a.cta.label} <ArrowForward size={20} />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Benefits ─────────────────────────────────────── */}
        <section className="benefits">
          <div className="container">
            <div className="section-head section-head--split">
              <div>
                <p className="eyebrow">Benefits</p>
                <h2 className="section-head__statement">
                  Engage in a community of pioneering organisations who are taking steps to improve sustainability across
                  their supply chains, and introduce circularity into their end-products.
                </h2>
              </div>
              <Link className="btn btn--primary btn--lg" href="/case-studies/">
                Case Studies
              </Link>
            </div>
            <ul className="benefits__grid">
              {BENEFITS.map((b) => (
                <li className="benefit" key={b.title}>
                  <div className="benefit__icon">
                    <img src={b.icon} alt="" />
                  </div>
                  <div>
                    <h3>{b.title}</h3>
                    <p>{b.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Case studies teaser ──────────────────────────── */}
        <section className="cs-teaser">
          <div className="container">
            <div className="section-head section-head--center">
              <h2>Case Studies and Thought Leadership</h2>
              <p>
                Read case studies generated by our buyers and suppliers who have achieved circularity across their supply
                chains. Furthermore research papers from leaders in the field.
              </p>
            </div>
            <Carousel className="cs-teaser__grid" label="Latest case studies">
              {featured.map((p) => (
                <PostCard key={p.slug} post={p} variant="simple" />
              ))}
            </Carousel>
            <p className="cs-teaser__more">
              <Link className="btn btn--beige btn--lg" href="/case-studies/">
                View all case studies
              </Link>
            </p>
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
