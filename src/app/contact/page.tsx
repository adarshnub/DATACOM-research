import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";
import { seoPages } from "@/lib/site";

export const metadata: Metadata = buildMetadata(seoPages.contact);

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to Datacom about your next infrastructure project."
        description="Send a product, project, distributor, warranty, or certification enquiry. The v1 API validates the lead and is ready for email/provider integration."
      />
      <section className="section">
        <div className="container split">
          <article className="info-panel">
            <h2>Regional offices</h2>
            <p>Headquarter: Dubai, United Arab Emirates.</p>
            <p>Branch: Riyadh, Saudi Arabia.</p>
            <p>
              Phone: <a href="tel:+97142858448">+971 4285 8448</a>
            </p>
          </article>
          <article className="info-panel">
            <h2>Send enquiry</h2>
            <ContactForm />
          </article>
        </div>
      </section>
    </>
  );
}
