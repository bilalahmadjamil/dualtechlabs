/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "dualtechlabs.com" }],
        destination: "https://www.dualtechlabs.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "dualtechlabs.vercel.app" }],
        destination: "https://www.dualtechlabs.com/:path*",
        permanent: true,
      },
      {
        source: "/services/custom-software-development",
        destination: "/services/custom-software-engineering",
        permanent: true,
      },
      {
        source: "/services/ai-development",
        destination: "/services/ai-systems-automation",
        permanent: true,
      },
      {
        source: "/services/ui-ux-design",
        destination: "/services/product-design-ux",
        permanent: true,
      },
      {
        source: "/services/cloud-devops",
        destination: "/services/cloud-platform-architecture",
        permanent: true,
      },
      {
        source:
          "/services/:slug(mobile-app-development|web-development|digital-transformation|fintech-development|api-development|cybersecurity|qa-testing|it-consulting)",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
