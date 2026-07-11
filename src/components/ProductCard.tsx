import Link from "next/link";
import type { CSSProperties } from "react";
import type { ProductCategory } from "@/lib/types";

export function ProductCard({ category }: { category: ProductCategory }) {
  return (
    <article className="product-card" style={{ "--accent": category.accent } as CSSProperties}>
      <h3>{category.title}</h3>
      <p>{category.summary}</p>
      <ul className="tag-list" aria-label={`${category.title} product examples`}>
        {category.products.slice(0, 4).map((product) => (
          <li key={product}>{product}</li>
        ))}
      </ul>
      <Link className="button" href={category.href}>
        Explore range
      </Link>
    </article>
  );
}
