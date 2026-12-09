import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // F8.8: the PDF route reads content/documents/*.pdf at run time; this makes sure the hosting build ships them with it.
  outputFileTracingIncludes: {
    "/documents/[file]": ["./content/documents/*.pdf"],
  },
  async headers() {
    const headersList = [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];

    if (process.env.CONTEXT !== "production") {
      headersList[0].headers.push({
        key: "X-Robots-Tag",
        value: "noindex, nofollow",
      });
    }

    return headersList;
  },
  async redirects() {
    return [
      {
        source: "/about",
        destination: "/#about",
        permanent: true,
      },
      {
        source: "/about.html",
        destination: "/#about",
        permanent: true,
      },
      {
        source: "/services",
        destination: "/#services",
        permanent: true,
      },
      {
        source: "/services.html",
        destination: "/#services",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/#contact",
        permanent: true,
      },
      {
        source: "/contact.html",
        destination: "/#contact",
        permanent: true,
      },
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
