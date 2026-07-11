import type { MetadataRoute } from "next";
import { productCategories, products, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/about-us",
    "/products",
    "/solutions",
    "/downloads",
    "/partner-program",
    "/design-engineers",
    "/design-installers",
    "/product-warranty",
    "/performance-warranty",
    "/become-a-distributor",
    "/contact"
  ];

  const categoryRoutes = productCategories.flatMap((category) => [
    category.href,
    ...(category.subcategories ?? []).map((subcategory) => subcategory.href)
  ]);

  const productRoutes = products.map((product) => `/product/${product.slug}`);

  return [...staticRoutes, ...categoryRoutes, ...productRoutes].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7
  }));
}
