import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Performance Warranty - Datacom",
  description: "Datacom performance warranty overview for structured cabling systems.",
  path: "/performance-warranty"
});

export default function PerformanceWarrantyPage() {
  return (
    <>
      <PageHero
        eyebrow="Performance warranty"
        title="System performance warranty."
        description="A confidence page for channel performance, certified installation, and documented structured cabling projects."
      />
      <section className="section">
        <div className="container card-grid">
          {["Certified installation", "Testing records", "Project registration"].map((item) => (
            <article className="info-panel" key={item}>
              <h2>{item}</h2>
              <p>Reserved for approved Datacom requirements, downloadable forms, and eligibility rules.</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
