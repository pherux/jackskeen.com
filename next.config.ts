import type { NextConfig } from "next";
import articles from "./src/data/insights/articles.json";
import insightRedirects from "./src/data/insights/redirects.json";
import legacyPages from "./src/data/legacy-pages.json";
import migrationRedirects from "./src/data/migration-redirects.json";
import { episodePath, podcastEpisodes } from "./src/data/podcast";
import { sitePages, topics } from "./src/data/site-pages";

const nextConfig: NextConfig = {
  agentRules: false,
  devIndicators: false,
  reactStrictMode: true,
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" },
    ],
  },
  async redirects() {
    const routes = [
      ...insightRedirects,
      ...migrationRedirects,
      {
        source: "/insights/podcast",
        destination: "/inside-the-circle",
        statusCode: 301,
      },
      { source: "/about-jack-skeen", destination: "/about", statusCode: 301 },
      {
        source: "/all-testimonials",
        destination: "/success-stories",
        statusCode: 301,
      },
      { source: "/the-roadmap", destination: "/roadmap", statusCode: 301 },
      {
        source: "/roadmap/how-it-works",
        destination: "/roadmap",
        statusCode: 301,
      },
    ];
    const canonicalPaths = new Set([
      ...sitePages.map((page) => page.path),
      ...legacyPages.map((page) => page.pathname),
      ...articles.map((article) => article.pathname),
      ...topics.map((topic) => `/insights/topics/${topic.slug}`),
      ...podcastEpisodes.map(episodePath),
      "/inside-the-circle",
      "/guests/jay-yang",
      "/roadmap-vault",
    ]);
    for (const { source } of routes) canonicalPaths.delete(source);
    canonicalPaths.delete("/");

    return [
      ...routes.flatMap((route) => [
        route,
        { ...route, source: `${route.source}/` },
      ]),
      // Match known pages so retired and unknown URLs can return a direct 404.
      ...Array.from(canonicalPaths, (path) => ({
        source: `${path}/`,
        destination: path,
        statusCode: 301,
      })),
    ];
  },
};

export default nextConfig;
