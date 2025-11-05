import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  compiler: {
    emotion: true, // Enables Emotion (used internally by MUI)
  },
};

export default nextConfig;
