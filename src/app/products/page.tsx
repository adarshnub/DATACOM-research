import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { buildMetadata } from "@/lib/seo";
import { productCategories, products, seoPages } from "@/lib/site";

export const metadata: Metadata = buildMetadata(seoPages.products);

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Structured cabling, cabinets, power, and data center products."
        description="Browse Datacom product families mapped from the existing catalog structure, with clear paths into copper, fiber, cabinets, PDUs, data center products, and BMS-control cables."
      />
      <section className="section">
        <div className="container card-grid">
          {productCategories.map((category) => (
            <ProductCard key={category.slug} category={category} />
          ))}
        </div>
      </section>
      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <span className="eyebrow">Featured products</span>
          <h2 className="headline" style={{ marginTop: 12 }}>
            High-interest catalog entries
          </h2>
          <div className="card-grid" style={{ marginTop: 34 }}>
            {products.map((product) => (
              <article className="product-card" key={product.slug}>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <ul className="feature-list">
                  {product.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <Link className="button" href={`/product/${product.slug}`}>
                  View product
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
