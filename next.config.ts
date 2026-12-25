import type { NextConfig } from "next";

const headers = [
  // shortcut: this does not limit scripts, because Next's own are inline; add a script policy if the site ever shows text written by visitors.
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "geolocation=(self), camera=(), microphone=()" },
];

const config: NextConfig = {
  headers: async () => [{ source: "/:path*", headers }],
};

export default config;
