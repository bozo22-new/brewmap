import { shareImage, shareImageSize } from "@/components/ShareImage";

export const alt = "BrewMap, a map of Chennai cafés";
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage("Chennai, one coffee at a time", "A map of the city’s cafés");
}
