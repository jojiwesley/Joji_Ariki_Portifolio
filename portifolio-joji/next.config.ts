import type { NextConfig } from "next";

const ONE_YEAR_SECONDS = 31_536_000;
const RESUME_PATHS = [
  "/resume.pdf",
  "/resume-pt.pdf",
  "/resume-en.pdf",
  "/resume-es.pdf",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: ONE_YEAR_SECONDS,
    deviceSizes: [640, 828, 1080, 1200],
    imageSizes: [32, 64, 128, 256, 384],
    qualities: [75],
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=2592000, s-maxage=31536000, stale-while-revalidate=86400",
          },
        ],
      },
      ...RESUME_PATHS.map((source) => ({
        source,
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=604800, s-maxage=2592000, stale-while-revalidate=86400",
          },
        ],
      })),
      {
        source: "/llms.txt",
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
