import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Partner Program - Datacom",
  description: "Datacom partner, certification, warranty, and distributor pathways.",
  path: "/partner-program"
});

export default function PartnerProgramPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner program"
        title="Programs for consultants, design engineers, installers, and distributors."
        description="Keep the partner journey public and lead-focused in v1, while linking protected legacy portals externally when needed."
      />
      <section className="section">
        <div className="container card-grid">
          {[
            ["/design-engineers", "Design engineers", "Certification support for consultants and specification teams."],
            ["/design-installers", "System integrators", "Installer-facing certification and project confidence."],
            ["/become-a-distributor", "Become a distributor", "Regional distribution and availability conversations."]
          ].map(([href, title, text]) => (
            <article className="info-panel" key={href}>
              <h2>{title}</h2>
              <p>{text}</p>
              <Link className="button" href={href}>
                View pathway
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
