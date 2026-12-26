import type { MetadataRoute } from "next";
import { SITE_BASE } from "@/lib/metadata";

/**
 * Every search engine, AI assistant and link-preview crawler may read the
 * whole site; only /thank-you/ and server endpoints are excluded.
 * SITE_NOINDEX="true" restores the emergency full disallow.
 */
const AI_BOTS = [
  "Googlebot",
  "Googlebot-Image",
  "Googlebot-Video",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "DuckAssistBot",
  "YandexBot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "Amazonbot",
  "MistralAI-User",
  "cohere-ai",
  "YouBot",
  "CCBot",
  "DiffBot",
  "Bytespider",
  "facebookexternalhit",
  "WhatsApp",
  "LinkedInBot",
  "Twitterbot",
];

export default function robots(): MetadataRoute.Robots {
  if (process.env.SITE_NOINDEX === "true") {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/thank-you/", "/api/", "/*?_rsc="] },
      ...AI_BOTS.map((ua) => ({
        userAgent: ua,
        allow: "/",
        disallow: ["/thank-you/", "/api/", "/*?_rsc="],
      })),
    ],
    sitemap: `${SITE_BASE}/sitemap.xml`,
  };
}
