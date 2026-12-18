import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  devIndicators: false,
  images: {
    domains: ["assets.aceternity.com", "images.unsplash.com"],
  },
};

export default nextConfig;
