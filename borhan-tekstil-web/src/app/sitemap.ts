import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { products } from "@/data/collections";

const BASE = "https://www.borhantekstil.com";
const ROUTES = ["", "/about", "/collections", "/try-on", "/export", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const lang of locales) {
    for (const route of ROUTES) {
      entries.push({
        url: `${BASE}/${lang}${route}`,
        changeFrequency: "monthly",
        priority: route === "" ? 1 : 0.8,
      });
    }
    for (const product of products) {
      entries.push({
        url: `${BASE}/${lang}/collections/${product.slug}`,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
