import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Certification Program for System Integrators - Datacom",
  description: "Datacom certification pathway for system integrators and installers.",
  path: "/design-installers"
});

export default function DesignInstallersPage() {
  return (
    <>
      <PageHero
        eyebrow="Installer certification"
        title="Certification program for system integrators."
        description="A practical installer pathway for product handling, deployment quality, warranty compliance, and project handover."
      />
      <section className="section">
        <div className="container card-grid">
          {["Installation standards", "Channel testing", "Project handover"].map((item) => (
            <article className="info-panel" key={item}>
              <h2>{item}</h2>
              <p>Publish approved Datacom installer requirements and training details here when finalized.</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
