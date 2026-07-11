import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { findProduct, productCategories, products, siteUrl } from "@/lib/site";

type ProductPageProps = {
  params: Promise<{ slug?: string[] }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({ slug: [product.slug] }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(slug);

  if (!product) {
    return buildMetadata({
      title: "Product - Datacom",
      description: "Datacom structured cabling product detail.",
      path: "/product"
    });
  }

  return buildMetadata({
    title: `${product.name} - Datacom`,
    description: product.description,
    path: `/product/${product.slug}`
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = findProduct(slug);

  if (!product) {
    notFound();
  }

  const category = productCategories.find((item) => item.slug === product.categorySlug);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.partNumber,
    category: category?.title,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: "Datacom"
    },
    url: `${siteUrl}/product/${product.slug}`
  };

  return (
    <>
      <PageHero eyebrow={category?.title ?? "Product"} title={product.name} description={product.description} />
      <section className="section">
        <div className="container split">
          <article className="info-panel">
            <h2>Product role</h2>
            <p>
              This v1 detail page is designed as an SEO-ready catalog surface. It can later connect
              to full datasheets, stock systems, or a commerce backend without changing the public URL.
            </p>
          </article>
          <article className="info-panel">
            <h2>Key features</h2>
            <ul className="feature-list">
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            {product.partNumber ? <p>Part number: {product.partNumber}</p> : null}
          </article>
        </div>
      </section>
      <script className="json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script
        className="json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
              { name: product.name, path: `/product/${product.slug}` }
            ])
          )
        }}
      />
    </>
  );
}
