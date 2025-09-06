/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: {
    buildActivity: false,
    buildActivityPosition: "bottom-right", // or any position, but set false to hide
    // position: "bottom-right", // Updated from buildActivityPosition
  },
  experimental: {
    forceSwcTransforms: true,
  },
  reactStrictMode: false,
  images: {
    domains: ["ui-avatars.com", "cb-profile-image.s3.ap-south-1.amazonaws.com"], // Add any external domains you're using for images
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
        pathname: "/server/uploads/**",
      },
    ],
    unoptimized: false, // Set to true if you want to skip image optimization
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Enable static file serving from /public directory
  webpack(config) {
    config.module.rules.push({
      test: /\.(png|jpe?g|gif|pdf|svg|webp)$/i,
      type: "asset/resource",
    });

    // Handle canvas module for react-pdf
    config.resolve.fallback = {
      ...config.resolve.fallback,
      canvas: false,
    };

    return config;
  },
};

module.exports = nextConfig;
