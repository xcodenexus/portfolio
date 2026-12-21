import type { NextConfig } from "next";

/**
 * Security headers sent on every route. The Content-Security-Policy is not here: it needs a fresh nonce per request,
 * so src/proxy.ts sets it.
 */
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  // Do not announce the framework in an X-Powered-By header.
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  async redirects() {
    return [
      // The security service moved to its own landing page.
      { source: "/services/website-security", destination: "/security", permanent: true },
      // Chatbots and automation are now features of the AI Lead Response System.
      { source: "/automation", destination: "/lead-response", permanent: true },
    ];
  },
};

export default nextConfig;
