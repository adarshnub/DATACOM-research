import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.datacom-networking.com"
      }
    ]
  },
  async redirects() {
    return [
      {
        source: "/catalogues-brochures",
        destination: "/downloads",
        permanent: true
      },
      {
        source: "/catalogues-brochures/",
        destination: "/downloads",
        permanent: true
      },
      {
        source: "/datasheet",
        destination: "/downloads#datasheets",
        permanent: true
      },
      {
        source: "/datasheet/",
        destination: "/downloads#datasheets",
        permanent: true
      }
    ];
  }
};

export default nextConfig;
