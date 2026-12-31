import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/account", "/apply/", "/demo/"] }],
    sitemap: "https://www.voyara.com/sitemap.xml",
  };
}
