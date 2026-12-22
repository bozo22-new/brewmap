import type { MetadataRoute } from "next";
import { areas, cafes } from "@/lib/cafes";
import { areaPath, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/explore", ...areas.slice(1).map(areaPath), ...cafes.map((cafe) => `/cafe/${cafe.id}`)].map((path) => ({ url: siteUrl + path }));
}
