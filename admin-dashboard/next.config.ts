import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  rewrites: async () => [
    {
      source: '/:path*',
      destination: '/',
    },
  ],
  reactStrictMode: true,
  compiler: {
    styledComponents: true,
    removeConsole: process.env.NODE_ENV === 'production',
  },
  images: {
    domains: ['http://localhost:3000/'],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    scrollRestoration: true,
    // Removed unsupported newNextLinkBehavior
  },
  staticPageGenerationTimeout: 300,
};

export default nextConfig;
