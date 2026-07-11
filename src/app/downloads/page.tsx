import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { buildMetadata } from "@/lib/seo";
import { downloads } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Downloads - Datacom Catalogues and Datasheets",
  description: "Find Datacom catalogues, brochures, datasheets, and warranty resources.",
  path: "/downloads"
});

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        eyebrow="Downloads"
        title="Catalogues, brochures, datasheets, and warranty resources."
        description="A structured download center for buyers, consultants, design engineers, system integrators, and distributor teams."
      />
      <section className="section">
        <div className="container card-grid">
          {downloads.map((item) => (
            <article className="download-card" key={item.title} id={item.type === "Datasheet" ? "datasheets" : "catalogues"}>
              <strong>{item.type}</strong>
              <h2>{item.title}</h2>
              <p>
                This prototype preserves the download entry and URL strategy. Attach final PDF assets
                when Datacom approves the file library.
              </p>
              <Link className="button" href={item.href}>
                Open resource
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
