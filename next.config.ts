import type { NextConfig } from "next";

// Images uploaded in the admin are served by Cloudinary, or by the API itself
// (/uploads) when Cloudinary isn't configured.
const apiUrl = new URL(process.env.CMS_API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1");

const nextConfig: NextConfig = {
  images: {
    // WebP keeps the first request faster when the resized image is not cached yet.
    formats: ["image/webp"],
    imageSizes: [32, 48, 64, 96, 128, 256, 288, 320, 384, 448, 576],
    qualities: [60, 75],
    // Lets `next dev` optimise uploads served by the API on localhost.
    // Never enabled in production (it would expose the internal network).
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      {
        protocol: apiUrl.protocol.replace(":", "") as "http" | "https",
        hostname: apiUrl.hostname,
        port: apiUrl.port,
        pathname: "/uploads/**",
      },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  poweredByHeader: false,
  // www and non-www both served 200 = duplicate site for Google. Send www to the main domain (301).
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.thewebhero.in" }],
        destination: "https://thewebhero.in/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Brand logo sprite: cache for a day, refresh in the background after.
        source: "/brand-icons.svg",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          // HTTPS only for a year (the site is never served over plain HTTP).
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
