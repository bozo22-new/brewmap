import type { MetadataRoute } from "next";
import { areas, cafes } from "@/lib/cafes";
import { collections } from "@/lib/collections";
import { areaPath, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/explore", "/discover", ...collections.map(({ path }) => path), ...areas.slice(1).map(areaPath), ...cafes.filter((cafe) => !cafe.unchecked).map((cafe) => `/cafe/${cafe.id}`)].map((path) => ({ url: siteUrl + path }));
}
