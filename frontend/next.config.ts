import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Allow dev origins (e.g., network IP) to access Next.js dev resources
  allowedDevOrigins: [
    '192.168.1.4',
    'localhost',
  ],
};

export default nextConfig;
