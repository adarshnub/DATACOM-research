import type { Metadata } from "next";
import { siteUrl } from "./site";
import type { SeoMetadata } from "./types";

export function buildMetadata(seo: SeoMetadata): Metadata {
  const url = new URL(seo.path, siteUrl).toString();

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url,
      siteName: "Datacom",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description
    }
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Datacom",
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "United Arab Emirates"
    },
    telephone: "+971 4285 8448",
    sameAs: ["https://www.datacom-networking.com/"]
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).toString()
    }))
  };
}
