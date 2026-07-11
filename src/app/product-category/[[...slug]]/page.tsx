import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { findCategory, productCategories, products } from "@/lib/site";

type CategoryPageProps = {
  params: Promise<{ slug?: string[] }>;
};

export async function generateStaticParams() {
  return productCategories.flatMap((category) => [
    { slug: [category.slug] },
    ...(category.subcategories ?? []).map((subcategory) => ({ slug: subcategory.slug.split("/") }))
  ]);
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = findCategory(slug);

  if (!category) {
    return buildMetadata({
      title: "Product Category - Datacom",
      description: "Explore Datacom product categories.",
      path: "/product-category"
    });
  }

  return buildMetadata({
    title: `${category.title} - Datacom Product Category`,
    description: category.description,
    path: category.href
  });
}

export default async function ProductCategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = findCategory(slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter((product) => product.categorySlug === category.slug.split("/")[0]);

  return (
    <>
      <PageHero eyebrow="Product category" title={category.title} description={category.description} />
      <section className="section">
        <div className="container split">
          <div className="info-panel">
            <h2>Range summary</h2>
            <p>{category.summary}</p>
            <ul className="feature-list">
              {category.products.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="card-grid" style={{ gridTemplateColumns: "1fr" }}>
            {category.subcategories?.map((subcategory) => (
              <article key={subcategory.slug} className="product-card" style={{ "--accent": subcategory.accent } as CSSProperties}>
                <h3>{subcategory.title}</h3>
                <p>{subcategory.description}</p>
                <Link className="button" href={subcategory.href}>
                  Explore
                </Link>
              </article>
            ))}
            {categoryProducts.map((product) => (
              <article key={product.slug} className="product-card" style={{ "--accent": category.accent } as CSSProperties}>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <Link className="button" href={`/product/${product.slug}`}>
                  View product
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <script
        className="json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
              { name: category.title, path: category.href }
            ])
          )
        }}
      />
    </>
  );
}
