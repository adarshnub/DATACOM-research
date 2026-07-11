import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";
import { references } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Datacom - Structured Cabling Brand",
  description: "Learn about Datacom's structured cabling, fiber optic, cabinets, and data center infrastructure focus.",
  path: "/about-us"
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Datacom"
        title="A regional structured infrastructure brand built for large project delivery."
        description="Datacom's public messaging centers on experience, availability, certification, warranty support, and a broad portfolio for enterprise and data center networking."
      />
      <section className="section">
        <div className="container split">
          <article className="info-panel">
            <h2>Positioning</h2>
            <p>
              The rebuild reframes Datacom from a conventional product catalog into a complete
              infrastructure partner for consultants, installers, distributors, and project owners.
            </p>
          </article>
          <div className="card-grid" style={{ gridTemplateColumns: "1fr" }}>
            {references.map((reference) => (
              <article className="info-panel" key={reference.title}>
                <h3>{reference.segment}</h3>
                <p>{reference.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
