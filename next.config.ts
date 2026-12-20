import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The security service moved to its own landing page.
      { source: "/services/website-security", destination: "/security", permanent: true },
    ];
  },
};

export default nextConfig;
