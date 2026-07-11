"use client";

import { Send } from "lucide-react";
import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const result = (await response.json()) as { message?: string };

    if (response.ok) {
      setStatus("success");
      setMessage(result.message ?? "Your enquiry has been received.");
      event.currentTarget.reset();
      return;
    }

    setStatus("error");
    setMessage(result.message ?? "Please check the form and try again.");
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="field-grid">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" required autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" required autoComplete="organization" />
        </div>
        <div className="field">
          <label htmlFor="country">Country</label>
          <input id="country" name="country" required autoComplete="country-name" />
        </div>
        <div className="field">
          <label htmlFor="enquiryType">Enquiry type</label>
          <select id="enquiryType" name="enquiryType" required defaultValue="">
            <option value="" disabled>
              Select one
            </option>
            <option>Project support</option>
            <option>Product enquiry</option>
            <option>Distributor request</option>
            <option>Warranty or certification</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required />
      </div>
      <p className="form-status" role="status" aria-live="polite">
        {message}
      </p>
      <button className="button primary" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Send enquiry"} <Send size={16} aria-hidden="true" />
      </button>
    </form>
  );
}
