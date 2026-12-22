import Link from "next/link";
import type { Cafe } from "@/lib/cafes";
import { areaPath } from "@/lib/site";
import Tumbler from "@/components/Tumbler";

const TILE = 256;

// Web Mercator, in pixels at the given zoom.
export function project(latitude: number, longitude: number, zoom: number) {
  const size = TILE * 2 ** zoom;
  const sin = Math.sin((latitude * Math.PI) / 180);
  return {
    x: ((longitude + 180) / 360) * size,
    y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * size,
  };
}

function range(from: number, to: number) {
  return Array.from({ length: to - from + 1 }, (_, index) => from + index);
}

type StreetsProps = { center: { x: number; y: number }; zoom: number; reach: { x: number; y: number } };

// Map images around a point, reaching the given number of pixels either side of it.
export function Streets({ center, zoom, reach }: StreetsProps) {
  const columns = range(Math.floor((center.x - reach.x) / TILE), Math.floor((center.x + reach.x) / TILE));
  const rows = range(Math.floor((center.y - reach.y) / TILE), Math.floor((center.y + reach.y) / TILE));

  const src = (x: number, y: number, retina = "") =>
    `https://${"abcd"[(x + y) % 4]}.basemaps.cartocdn.com/dark_nolabels/${zoom}/${x}/${y}${retina}.png?key=${process.env.NEXT_PUBLIC_CARTO_BASEMAP_KEY}`;

  return (
    <div className="area-streets">
      {rows.flatMap((y) =>
        columns.map((x) => (
          <img key={`${x}-${y}`} src={src(x, y)} srcSet={`${src(x, y, "@2x")} 2x`} alt="" width={TILE} height={TILE} loading="lazy" style={{ left: Math.round(x * TILE - center.x), top: Math.round(y * TILE - center.y) }} />
        ))
      )}
    </div>
  );
}

type AreaTileProps = { area: string; cafes: Cafe[]; size?: "large" | "wide" };

export default function AreaTile({ area, cafes, size }: AreaTileProps) {
  // Map pixels needed either side of the centre at the widest layout, so no gaps show at its edges.
  const reach = size === "large" ? { x: 500, y: 400 } : size === "wide" ? { x: 680, y: 220 } : { x: 260, y: 220 };

  // Map pixels the pins may spread across before the tile's edge or label would hide one.
  const room = size === "large" ? { x: 480, y: 320 } : size === "wide" ? { x: 420, y: 150 } : { x: 170, y: 140 };

  // A sample keeps busy areas readable; the checked cafés come first in the list.
  const shown = cafes.slice(0, 14);
  const place = (atZoom: number) => shown.flatMap((cafe) =>
    cafe.latitude != null && cafe.longitude != null ? [{ id: cafe.id, ...project(cafe.latitude, cafe.longitude, atZoom) }] : []
  );
  const spread = (values: number[]) => Math.max(...values) - Math.min(...values);
  let zoom = size === "large" ? 15 : 14;
  let points = place(zoom);
  while (zoom > 10 && (spread(points.map((point) => point.x)) > room.x || spread(points.map((point) => point.y)) > room.y)) {
    points = place(--zoom);
  }
  const middle = (values: number[]) => (Math.min(...values) + Math.max(...values)) / 2;
  const center = { x: middle(points.map((point) => point.x)), y: middle(points.map((point) => point.y)) };

  return (
    <Link href={areaPath(area)} className={`area-tile${size ? ` is-${size}` : ""}`}>
      {points.length > 0 && (
        <div className="area-map" aria-hidden="true">
          <Streets center={center} zoom={zoom} reach={reach} />
          {points.map((point, index) => (
            <span className="area-pin" key={point.id} style={{ left: Math.round(point.x - center.x), top: Math.round(point.y - center.y), transitionDelay: `${index * 25}ms` }}>
              <Tumbler size={14} />
            </span>
          ))}
        </div>
      )}
      <div className="area-label">
        <h3>{area}</h3>
        <span className="area-count">{cafes.length} {cafes.length === 1 ? "café" : "cafés"}</span>
        <p>{shown.map((cafe) => cafe.name).join(", ")}</p>
      </div>
    </Link>
  );
}
