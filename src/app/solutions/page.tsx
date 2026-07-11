import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";
import { seoPages, solutions } from "@/lib/site";

export const metadata: Metadata = buildMetadata(seoPages.solutions);

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Infrastructure solutions for enterprise, data center, GPON, PoE, and outside plant."
        description="Datacom solutions combine cable, connectivity, cabinets, enclosures, and power distribution into practical deployment paths for project teams."
      />
      <section className="section">
        <div className="container card-grid">
          {solutions.map((solution) => (
            <article className="solution-card" key={solution.slug}>
              <h2>{solution.title}</h2>
              <p>{solution.description}</p>
              <ul className="feature-list">
                {solution.proofPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
