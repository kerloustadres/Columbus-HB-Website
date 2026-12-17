import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Put the site CSS inside the HTML instead of a separate render-blocking file. Most visitors
  // are first-time sellers arriving from search, so they save a round trip before first paint.
  experimental: { inlineCss: true },
  async redirects() {
    return [
      // One canonical host: www.columbushb.com/* goes straight to columbushb.com/* in a single permanent hop.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.columbushb.com" }],
        destination: "https://columbushb.com/:path*",
        permanent: true,
      },
      // Short legal URLs people (and old links) guess.
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/terms", destination: "/terms-and-conditions", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // Baseline security headers on every response. HSTS leaves out includeSubDomains because
        // offers.columbushb.com is hosted elsewhere.
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
      {
        // Logo, video posters and videos never change under the same name, so browsers can keep them for a year.
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
