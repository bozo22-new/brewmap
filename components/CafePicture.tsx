import type { Cafe } from "@/lib/cafes";
import { isStandIn } from "@/lib/stand-ins";

export default function CafePicture({ cafe, large = false }: { cafe: Cafe; large?: boolean }) {
  if (!cafe.image) return null;
  return <>
    <img src={cafe.image} alt="" className={large ? "detail-image" : "cafe-image"} loading={large ? undefined : "lazy"} />
    {isStandIn(cafe.image) && <span className="stock-label">Stock photo</span>}
  </>;
}
