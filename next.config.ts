import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // This app lives inside a parent folder with its own lockfile; pin the root.
  turbopack: { root: process.cwd() },
};

export default nextConfig;
