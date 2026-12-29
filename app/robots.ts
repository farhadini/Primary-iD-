import type { MetadataRoute } from "next"

const SITE = "https://myprimaryid.com"

// /_next/ stays open: it holds the styles and scripts Google needs to see a page
// the way a patient does.
const PRIVATE = ["/api/", "/admin/", "/invitation/", "/investorsdeck/", "/primaryidFarhad/"]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Default — allow major search and AI crawlers
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "DuckDuckBot",
          "Slurp",
          "Yandex",
          "Baiduspider",
          "Applebot",
        ],
        allow: "/",
        disallow: PRIVATE,
      },
      // AI assistants — allow indexing of public content for citations/answers
      {
        userAgent: [
          "OAI-SearchBot", "ChatGPT-User", "GPTBot",
          "Claude-SearchBot", "Claude-User", "ClaudeBot", "anthropic-ai",
          "PerplexityBot", "Perplexity-User",
          "Google-Extended", "Applebot-Extended",
        ],
        allow: "/",
        disallow: PRIVATE,
      },
      // Everyone else
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE,
      },
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  }
}
