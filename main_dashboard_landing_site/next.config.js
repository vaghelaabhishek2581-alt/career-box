/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    instrumentationHook: false,
    forceSwcTransforms: true,
  },
  output: "standalone",
  images: {
    domains: ["localhost", "cb-profile-image.s3.ap-south-1.amazonaws.com"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ui-avatars.com",
        pathname: "/api/**",
      },
    ],
  },
  webpack: (config, { isServer }) => {
    // Optional: Add custom webpack configurations if needed
    return config;
  },
  typescript: {
    // Optional: Configure TypeScript if needed
    ignoreBuildErrors: true,
  },
  compiler: {},
};

module.exports = nextConfig;
