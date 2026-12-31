import type { MetadataRoute } from "next";
import { DESTINATIONS } from "@/data/destinations";
import { POSTS } from "@/data/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.voyara.com";
  const staticRoutes = [
    "",
    "/visas",
    "/how-it-works",
    "/track",
    "/help",
    "/contact",
    "/about",
    "/corporate-travel",
    "/partners",
    "/blog",
    "/tourist-visa",
    "/business-visa",
    "/transit-visa",
    "/group-visa",
    "/privacy",
    "/terms",
    "/refund-cancellation",
    "/visa-disclaimer",
    "/cookie-policy",
    "/grievance-policy",
  ].map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const }));

  return [
    ...staticRoutes,
    ...DESTINATIONS.map((d) => ({
      url: `${base}/visas/${d.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...POSTS.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      changeFrequency: "monthly" as const,
    })),
  ];
}
