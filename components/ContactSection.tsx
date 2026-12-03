"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { CONTACT } from "@/lib/content";
import { ChevronDown } from "./Icons";

type Status = "idle" | "sending" | "sent" | "error";

// Submissions go to Netlify Forms. The matching static form definition
// lives in public/__forms.html so Netlify can detect it at deploy time.
export default function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString();
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact__inner">
        <div className="contact__intro">
          <h2 id="contact-title">Get in touch</h2>
          <p>
            Please be in touch to add your name to the list (as a seller or as a buyer). Don’t hesitate to email us for
            any further question.
          </p>
          <dl className="contact__info">
            <div>
              <dt>Call us</dt>
              <dd>
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Email us</dt>
              <dd>
                <a className="u-underline" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form className="contact-form" name="contact" method="POST" onSubmit={onSubmit}>
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>
              Don’t fill this out: <input name="bot-field" />
            </label>
          </p>
          <div className="field">
            <label htmlFor="cf-first">First Name*</label>
            <input id="cf-first" name="firstName" required placeholder="Please enter your first name…" autoComplete="given-name" />
          </div>
          <div className="field">
            <label htmlFor="cf-last">Last Name*</label>
            <input id="cf-last" name="lastName" required placeholder="Please enter your last name…" autoComplete="family-name" />
          </div>
          <div className="field">
            <label htmlFor="cf-email">Email*</label>
            <input id="cf-email" name="email" type="email" required placeholder="Please enter your email address…" autoComplete="email" />
          </div>
          <div className="field field--select">
            <label htmlFor="cf-subject">Subject</label>
            <select id="cf-subject" name="subject" defaultValue="">
              <option value="" disabled>
                Please select…
              </option>
              <option>I’m a buyer</option>
              <option>I’m a supplier</option>
              <option>Request a demo</option>
              <option>Book a sourcing project</option>
              <option>Other</option>
            </select>
            <ChevronDown className="field__chev" />
          </div>
          <div className="field field--full">
            <label htmlFor="cf-message">Your Message</label>
            <textarea id="cf-message" name="message" rows={6} placeholder="Please enter your message…" />
          </div>
          <div className="contact-form__foot">
            <label className="check">
              <input type="checkbox" name="privacy" value="agreed" required />
              <span className="check__box" aria-hidden="true" />
              <span>
                I agree to the AMBIO-N <Link href="/privacy-policy/">Privacy Policy</Link>
              </span>
            </label>
            <button className="btn btn--white" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Submit Enquiry"}
            </button>
          </div>
          <p className="contact-form__status" role="status">
            {status === "sent" && "Thank you — we’ll be in touch shortly."}
            {status === "error" && `Sorry, something went wrong. Please email us at ${CONTACT.email}.`}
          </p>
        </form>
      </div>
    </section>
  );
}
