export type SeoMetadata = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

export type NavigationItem = {
  label: string;
  href: string;
  children?: NavigationItem[];
  external?: boolean;
};

export type ProductCategory = {
  title: string;
  slug: string;
  description: string;
  summary: string;
  href: string;
  accent: string;
  products: string[];
  subcategories?: ProductCategory[];
};

export type Product = {
  name: string;
  slug: string;
  categorySlug: string;
  partNumber?: string;
  description: string;
  features: string[];
};

export type Solution = {
  title: string;
  slug: string;
  description: string;
  proofPoints: string[];
};

export type DownloadItem = {
  title: string;
  type: "Catalogue" | "Brochure" | "Datasheet" | "Warranty";
  href: string;
};

export type ReferenceProject = {
  title: string;
  segment: string;
  description: string;
};
