import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Anciennes URL accentuées (liens et sitemap d'origine) : elles renvoyaient
  // une 404. On les redirige vers les vraies pages.
  async redirects() {
    return [
      ["roqya-thérapie", "roqya-therapie"],
      ["thérapie-cognitive", "therapie-cognitive"],
      ["hypnothérapie", "hypnotherapie"],
    ].flatMap(([from, to]) => [
      { source: `/${encodeURIComponent(from)}`, destination: `/${to}`, permanent: true },
      { source: `/${from}`, destination: `/${to}`, permanent: true },
    ]);
  },
};

export default nextConfig;
