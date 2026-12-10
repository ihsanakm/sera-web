import type { MetadataRoute } from "next";
import { brands, catalog, collections, productHref, productImage } from "@/lib/catalog";
import { siteUrl } from "@/lib/site";

const abs = (path: string) => new URL(path, siteUrl).toString();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/shop",
    ...collections.map((c) => `/shop/${c.slug}`),
    "/brands",
    ...brands.map((b) => `/brands/${b.slug}`),
    "/routines",
    ...["delivery-returns", "authenticity", "contact", "privacy", "terms"].map((t) => `/help/${t}`),
  ];
  return [
    ...pages.map((p) => ({ url: abs(p) })),
    ...catalog.map((p) => ({ url: abs(productHref(p)), images: [abs(productImage(p.id))] })),
  ];
}
