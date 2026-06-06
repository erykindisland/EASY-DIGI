import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Cloudflare Pages tidak mendukung Image Optimization bawaan Next.js
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
