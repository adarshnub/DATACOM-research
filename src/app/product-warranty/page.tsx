import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Product Warranty - Datacom",
  description: "Datacom product warranty overview for structured cabling and infrastructure products.",
  path: "/product-warranty"
});

export default function ProductWarrantyPage() {
  return (
    <>
      <PageHero
        eyebrow="Warranty"
        title="Product warranty."
        description="A public warranty overview for Datacom products, with room for approved terms, downloadable forms, and project registration later."
      />
      <section className="section">
        <div className="container split">
          <article className="info-panel">
            <h2>Warranty role</h2>
            <p>Use this page to explain product coverage, claim requirements, documentation, and approved installation conditions.</p>
          </article>
          <article className="info-panel">
            <h2>Next integration</h2>
            <p>When Datacom provides final legal wording, attach warranty PDFs and add structured FAQ schema.</p>
          </article>
        </div>
      </section>
    </>
  );
}
