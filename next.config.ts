import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Temporary rewrite for a domain verification test. Remove after the test.
  async rewrites() {
    return [{ source: "/.well-known/aiven/:path*", destination: "/api/aiven-wk" }];
  },
};

export default nextConfig;
