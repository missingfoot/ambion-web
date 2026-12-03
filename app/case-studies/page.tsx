import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import PostList from "./PostList";

export const metadata: Metadata = {
  title: "Case Studies & Thought Leadership",
  description:
    "Procurement professionals from around the world use AMBIO-N’s marketplace and support services to create circular end products, with a reduced environmental footprint.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <Header variant="dark" />
      <main id="main">
        <section className="page-hero page-hero--cs">
          <div className="container">
            <p className="eyebrow eyebrow--sage">Case Studies &amp; Thought Leadership</p>
            <h1 className="page-hero__statement">
              Procurement professionals from around the world use AMBIO-N’s marketplace and support services to create
              circular end products, with a reduced environmental footprint.
            </h1>
          </div>
        </section>
        <PostList />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
