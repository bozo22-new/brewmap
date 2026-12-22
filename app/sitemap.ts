import type { MetadataRoute } from "next";
import { cafes } from "@/lib/cafes";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/explore", ...cafes.map((cafe) => `/cafe/${cafe.id}`)].map((path) => ({ url: siteUrl + path }));
}
