import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { store } from "@/lib/store";

export default function robots(): MetadataRoute.Robots {
  // Keep the whole site out of search results until launch.
  if (store.demo) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/checkout", "/wishlist", "/review"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
