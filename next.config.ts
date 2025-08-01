import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["@chakra-ui/react"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "jennys-glow-bucket.s3.eu-west-1.amazonaws.com",
      },
    ],
    domains: ["jennys-glow-bucket.s3.eu-west-1.amazonaws.com"],
  },
  // output: "standalone",
};

export default nextConfig;
