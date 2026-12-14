import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/resume/Tushar_Jadhav_Resume.pdf",
        destination: "/resume/Tushar_Resume_2027.pdf",
      },
    ];
  },
};

export default nextConfig;
