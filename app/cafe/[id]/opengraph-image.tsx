import { notFound } from "next/navigation";
import { shareImage, shareImageSize } from "@/components/ShareImage";
import { cafes } from "@/lib/cafes";

export const alt = "The café’s name and neighbourhood";
export const size = shareImageSize;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cafe = cafes.find((item) => item.id === id);
  if (!cafe) notFound();
  return shareImage(cafe.name, `${cafe.area}, Chennai`);
}
