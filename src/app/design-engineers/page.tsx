import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Certification Program for Design Engineers - Datacom",
  description: "Datacom certification pathway for design engineers and consultants.",
  path: "/design-engineers"
});

export default function DesignEngineersPage() {
  return (
    <>
      <PageHero
        eyebrow="Certification"
        title="Certification program for design engineers."
        description="A clear consultant-facing page for specification confidence, product standards, warranty alignment, and project documentation."
      />
      <section className="section">
        <div className="container card-grid">
          {["Specification support", "Product documentation", "Warranty alignment"].map((item) => (
            <article className="info-panel" key={item}>
              <h2>{item}</h2>
              <p>Use this page to publish final Datacom training requirements, eligibility, and approved documentation.</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
