import type {
  DownloadItem,
  NavigationItem,
  Product,
  ProductCategory,
  ReferenceProject,
  SeoMetadata,
  Solution
} from "./types";

export const siteUrl = "https://www.datacom-networking.com";

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "Copper", href: "/product-category/copper" },
      { label: "Fiber Optic", href: "/product-category/fiber-optic" },
      { label: "Cabinet & Enclosures", href: "/product-category/cabinet-enclosures" },
      { label: "Power Distribution Units", href: "/product-category/power-distribution-units" },
      { label: "Datacenter Products", href: "/product-category/datacenter-products" },
      { label: "BMS-Control Cables", href: "/product-category/bms-control-cables" }
    ]
  },
  { label: "Cable Lab", href: "/twisted-pair-demo" },
  { label: "Solutions", href: "/solutions" },
  { label: "Downloads", href: "/downloads" },
  {
    label: "Partner",
    href: "/partner-program",
    children: [
      { label: "Certification", href: "/design-engineers" },
      { label: "Installer Program", href: "/design-installers" },
      { label: "Become a Distributor", href: "/become-a-distributor" }
    ]
  },
  { label: "Contact", href: "/contact" }
];

export const productCategories: ProductCategory[] = [
  {
    title: "Copper",
    slug: "copper",
    href: "/product-category/copper",
    accent: "#e11d2e",
    summary: "High-performance copper cabling and connectivity for modern structured networks.",
    description:
      "Datacom copper systems cover CAT6, CAT6A, CAT8, patch cords, keystone jacks, plugs, faceplates, adapters, and patch panels for enterprise and data center deployments.",
    products: ["CAT6 Cable", "CAT6A Cable", "CAT8 Cable", "Keystone Jacks & Plugs", "Patch Panels", "UTP/STP Patch Cords"],
    subcategories: [
      {
        title: "Copper Cables",
        slug: "copper/copper-cables",
        href: "/product-category/copper/copper-cables",
        accent: "#e11d2e",
        summary: "CAT6, CAT6A, and CAT8 cable families.",
        description: "Balanced twisted-pair cable options for backbone, horizontal, and high-bandwidth links.",
        products: ["CAT6 Cable", "CAT6A Cable", "CAT8 Cable"]
      },
      {
        title: "Copper Connectivity",
        slug: "copper/copper-connectivity",
        href: "/product-category/copper/copper-connectivity",
        accent: "#e11d2e",
        summary: "Termination and patching hardware.",
        description: "Connectivity hardware for dependable channel performance from port to endpoint.",
        products: ["Keystone Jacks & Plugs", "Patch Panels", "Faceplates & Adapters"]
      }
    ]
  },
  {
    title: "Fiber Optic",
    slug: "fiber-optic",
    href: "/product-category/fiber-optic",
    accent: "#18a0fb",
    summary: "Fiber cabling, panels, splitters, enclosures, pigtails, and patch cords.",
    description:
      "Datacom fiber optic systems support indoor, outdoor, and indoor/outdoor distribution with rack panels, wall enclosures, PLC splitters, DIN rail boxes, DOME closures, and fiber termination hardware.",
    products: ["Indoor Fiber Cable", "Outdoor Fiber Cable", "Fiber Patch Panels", "PLC Splitters", "DOME Enclosures", "Pigtails & Patch Cords"]
  },
  {
    title: "Cabinet & Enclosures",
    slug: "cabinet-enclosures",
    href: "/product-category/cabinet-enclosures",
    accent: "#f59e0b",
    summary: "Floor standing, wall mount, FTTH, and outdoor cabinets.",
    description:
      "Cabinet and enclosure families support network rooms, server environments, FTTH deployments, outdoor telecom installations, and cable management accessories.",
    products: ["Networking Cabinets", "Server Cabinets", "Wall Mount Cabinets", "FTTH Cabinets", "Outdoor Cabinets", "Cable Management Accessories"]
  },
  {
    title: "Power Distribution Units",
    slug: "power-distribution-units",
    href: "/product-category/power-distribution-units",
    accent: "#22c55e",
    summary: "Rack power distribution for cabinet and data center environments.",
    description:
      "Datacom PDUs help organize and deliver power inside network and server cabinets, supporting resilient cabinet-level infrastructure.",
    products: ["Rack PDUs", "Metered PDU Options", "Power Accessories"]
  },
  {
    title: "Datacenter Products",
    slug: "datacenter-products",
    href: "/product-category/datacenter-products",
    accent: "#8b5cf6",
    summary: "Integrated data center connectivity and cabinet infrastructure.",
    description:
      "Data center products combine high-density cabling, cabinets, power, management, and connectivity hardware for scalable digital infrastructure.",
    products: ["Server Cabinets", "MPO/MTP Cabling", "High-Density Panels", "Rack Power", "Cable Management"]
  },
  {
    title: "BMS-Control Cables",
    slug: "bms-control-cables",
    href: "/product-category/bms-control-cables",
    accent: "#64748b",
    summary: "D-SENSE control, instrumentation, and audio cable families.",
    description:
      "D-SENSE control cable ranges support building management, instrumentation, and audio-control applications in shielded and unshielded variants.",
    products: ["D-SENSE Shielded Control Cable", "Audio Control Cable", "Instrumentation Cable", "Paired Control Cables"]
  }
];

export const products: Product[] = [
  {
    name: "CAT6A UTP Ultra Slim Patchcords",
    slug: "cat6a-utp-ultra-slim-patchcords",
    categorySlug: "copper",
    partNumber: "DC-PC6A-US",
    description: "Slim copper patching for dense cabinet environments where airflow, bend radius, and port access matter.",
    features: ["CAT6A performance", "Reduced cable bulk", "High-density patching"]
  },
  {
    name: "CAT 8 Shielded Keystone Jack",
    slug: "cat-8-shielded-keystone-jack",
    categorySlug: "copper",
    partNumber: "DC-CJ8XSNST",
    description: "Shielded keystone connectivity for high-bandwidth copper channels.",
    features: ["Shielded body", "Fast termination", "High-speed copper channels"]
  },
  {
    name: "Pre-Terminated MPO/MTP Cabling",
    slug: "pre-terminated-mpo-mtp-cabling",
    categorySlug: "fiber-optic",
    description: "Factory-terminated fiber assemblies designed to accelerate data center deployment and reduce field termination risk.",
    features: ["Factory-tested", "High-density fiber", "Fast installation"]
  },
  {
    name: "Rack Mount PLC Splitter",
    slug: "rack-mount-plc-splitter",
    categorySlug: "fiber-optic",
    description: "Rack mount optical splitting for FTTH and GPON distribution architectures.",
    features: ["Rack-ready format", "GPON distribution", "Organized fiber management"]
  },
  {
    name: "Server Cabinet DCS Series",
    slug: "server-cabinet-dcs-series",
    categorySlug: "cabinet-enclosures",
    description: "Server cabinet platform for data center and enterprise equipment rooms.",
    features: ["Structured cable management", "Rack equipment support", "Ventilated enclosure"]
  },
  {
    name: "Outdoor Equipment Cabinet With Cooling",
    slug: "outdoor-equipment-cabinet-with-cooling",
    categorySlug: "cabinet-enclosures",
    description: "Outdoor cabinet for telecom and edge infrastructure deployments requiring environmental protection.",
    features: ["Outdoor-rated enclosure", "Cooling-ready", "Telecom deployment"]
  }
];

export const solutions: Solution[] = [
  {
    title: "Enterprise Network Solutions",
    slug: "enterprise-network-solutions",
    description: "Structured copper, fiber, cabinets, and connectivity for office, campus, healthcare, education, and government networks.",
    proofPoints: ["End-to-end channel components", "Installer-friendly product families", "Warranty and certification support"]
  },
  {
    title: "Data Center Solutions",
    slug: "data-center-solutions",
    description: "High-density cabling, cabinets, PDU infrastructure, and fiber backbones for scalable data center builds.",
    proofPoints: ["MPO/MTP deployment paths", "Rack and cable management", "Power and connectivity coordination"]
  },
  {
    title: "GPON Solutions",
    slug: "gpon-solutions",
    description: "Fiber splitters, panels, pigtails, enclosures, and termination boxes for passive optical networks.",
    proofPoints: ["Splitter and enclosure options", "FTTH-ready hardware", "Outdoor and indoor distribution"]
  },
  {
    title: "Power Over Ethernet Solutions",
    slug: "power-over-ethernet-solutions",
    description: "Copper connectivity and cable infrastructure for connected devices, cameras, access points, and building systems.",
    proofPoints: ["Reliable channel performance", "Dense patching", "IoT and smart-building readiness"]
  },
  {
    title: "Outside Plant Solutions",
    slug: "outside-plant-solutions",
    description: "Outdoor fiber, DOME enclosures, inline closures, and cabinets for campus and carrier-style infrastructure.",
    proofPoints: ["Outdoor cable paths", "Environmental protection", "Field serviceability"]
  }
];

export const downloads: DownloadItem[] = [
  { title: "Structured Cabling Catalogue", type: "Catalogue", href: "/downloads#catalogues" },
  { title: "Fiber Optic Product Brochure", type: "Brochure", href: "/downloads#catalogues" },
  { title: "Copper Datasheets", type: "Datasheet", href: "/downloads#datasheets" },
  { title: "Cabinet Datasheets", type: "Datasheet", href: "/downloads#datasheets" },
  { title: "Product Warranty", type: "Warranty", href: "/product-warranty" },
  { title: "Performance Warranty", type: "Warranty", href: "/performance-warranty" }
];

export const references: ReferenceProject[] = [
  {
    title: "Large project availability",
    segment: "Enterprise and infrastructure",
    description: "Datacom positions stock availability and regional support as a key advantage for large structured cabling projects."
  },
  {
    title: "Certified infrastructure",
    segment: "Quality and assurance",
    description: "Current brand messaging emphasizes UL certification, warranty programs, and long-running market experience."
  },
  {
    title: "Regional footprint",
    segment: "Middle East distribution",
    description: "Headquartered in Dubai with a Riyadh branch, Datacom supports distributors, installers, and project teams."
  }
];

export const seoPages: Record<string, SeoMetadata> = {
  home: {
    title: "Structured Cabling and Data Center Infrastructure - Datacom",
    description: "Datacom delivers copper, fiber optic, cabinets, PDUs, FTTH, GPON, PoE, and data center infrastructure under one connected platform.",
    path: "/",
    keywords: ["structured cabling", "fiber optic", "data center infrastructure", "Datacom"]
  },
  products: {
    title: "Products - Datacom Structured Cabling",
    description: "Explore Datacom copper, fiber optic, cabinets, PDUs, data center products, and BMS-control cable families.",
    path: "/products"
  },
  solutions: {
    title: "Solutions - Datacom Networking",
    description: "Enterprise, data center, GPON, PoE, IoT, and outside plant solutions from Datacom.",
    path: "/solutions"
  },
  contact: {
    title: "Contact Datacom - Structured Cabling Experts",
    description: "Contact Datacom for product enquiries, distributor requests, project support, and structured cabling guidance.",
    path: "/contact"
  }
};

export function findCategory(slug?: string[]) {
  if (!slug || slug.length === 0) {
    return undefined;
  }
  const joined = slug.join("/");
  const flat = productCategories.flatMap((category) => [category, ...(category.subcategories ?? [])]);
  return flat.find((category) => category.slug === joined || category.slug.endsWith(joined));
}

export function findProduct(slug?: string[]) {
  if (!slug || slug.length === 0) {
    return undefined;
  }
  return products.find((product) => product.slug === slug.join("/"));
}
