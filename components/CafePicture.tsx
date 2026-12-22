import type { Cafe } from "@/lib/cafes";
import { project, Streets } from "@/components/AreaTile";
import Tumbler from "@/components/Tumbler";

const ZOOM = 16;

// A listing without a photo shows the streets around it, with its pin in the middle.
export default function CafePicture({ cafe, large = false }: { cafe: Cafe; large?: boolean }) {
  if (cafe.image) return <img src={cafe.image} alt="" className={large ? "detail-image" : "cafe-image"} loading={large ? undefined : "lazy"} />;
  if (cafe.latitude == null || cafe.longitude == null) return null;

  return (
    <div className={large ? "detail-image street-picture" : "cafe-image street-picture"} aria-hidden="true">
      <div className="area-map">
        <Streets center={project(cafe.latitude, cafe.longitude, ZOOM)} zoom={ZOOM} reach={large ? { x: 520, y: 240 } : { x: 330, y: 200 }} />
        <span className="area-pin"><Tumbler size={14} /></span>
      </div>
    </div>
  );
}
