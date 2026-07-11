import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Become a Distributor - Datacom",
  description: "Apply to become a Datacom distributor for structured cabling and networking infrastructure products.",
  path: "/become-a-distributor"
});

export default function BecomeDistributorPage() {
  return (
    <>
      <PageHero
        eyebrow="Distributor"
        title="Become a Datacom distributor."
        description="A lead-generation pathway for partners who want access to Datacom structured cabling, cabinets, fiber, and data center product families."
      />
      <section className="section">
        <div className="container split">
          <article className="info-panel">
            <h2>Partner fit</h2>
            <p>Ideal for regional distributors, project suppliers, and infrastructure partners serving enterprise and telecom markets.</p>
          </article>
          <article className="info-panel">
            <h2>Start the conversation</h2>
            <p>Route distributor interest to the same validated contact flow for v1.</p>
            <Link className="button primary" href="/contact">
              Contact sales
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
