/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Enable the new App Router (already default in Next 13+)
  experimental: {
    appDir: true,
  },
  // Cloudflare Pages does not support the built‑in Image Optimization yet
  images: {
    unoptimized: true,
  },
  // Build output that works on static hosts / Cloudflare Pages
  output: 'standalone',
  // Optional: define the base path for subdomains if you want to use rewrites
  // (middleware already handles subdomain routing)
};

module.exports = nextConfig;
