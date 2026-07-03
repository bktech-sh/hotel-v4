import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next.js 16: `qualities` must be explicitly allowlisted (default is [75]).
    qualities: [60, 75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
        // NOTE: intentionally NOT setting `search: ""` — Next 16 rejects query
        // strings when search is empty, but Unsplash URLs carry ?auto=format&...
        // Omitting `search` allows those query params through.
      },
    ],
  },
};

export default nextConfig;
