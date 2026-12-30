import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components + Partial Prefetching: the defaults for a new Next.js 16 app.
  // They let page switches (Both / Supermarket / Chit Funds) feel instant.
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
