import type { NextConfig } from "next";

// Long-lived browser cache for static media in /public (images, videos, fonts)
const STATIC_CACHE = "public, max-age=31536000, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,

  images: {
    // AVIF first (≈30-50% smaller than WebP), WebP fallback
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    remotePatterns: [
      {
        protocol: "https",
        hostname: "eazotel-client-webp-image.s3.ap-south-1.amazonaws.com",
      },
    ],
  },

  experimental: {
    // tree-shake big icon / slider packages so only used parts are shipped
    optimizePackageImports: ["react-icons", "swiper", "react-datepicker"],
  },

  // The New Year 2027 page is retired; send old links and ads to the home page
  async redirects() {
    return [
      { source: "/new-year-2027", destination: "/", permanent: false },
      { source: "/new-year-2027/:path*", destination: "/", permanent: false },
      { source: "/itineraries/new-year-2026-27.pdf", destination: "/", permanent: false },
    ];
  },

  async headers() {
    return [
      {
        source:
          "/:all*(png|jpg|jpeg|JPG|webp|avif|gif|svg|ico|mp4|webm|woff|woff2)",
        headers: [{ key: "Cache-Control", value: STATIC_CACHE }],
      },
    ];
  },
};

export default nextConfig;
