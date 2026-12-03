import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import path from "node:path";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Privacy Policy" };

// Restored verbatim from the original ambio-n.com WordPress site (25 Feb 2019).
const policyHtml = readFileSync(path.join(process.cwd(), "lib/privacy-policy.html"), "utf8");

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header variant="dark" />
      <main id="main">
        <section className="page-hero page-hero--slim">
          <div className="container">
            <h1 className="page-hero__title">Privacy Policy</h1>
          </div>
        </section>
        <section className="prose-section">
          <div className="container prose" dangerouslySetInnerHTML={{ __html: policyHtml }} />
        </section>
      </main>
      <Footer />
    </>
  );
}
