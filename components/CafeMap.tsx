"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { CircleMarker, MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import type { Cafe } from "@/lib/cafes";
import { project } from "@/components/AreaTile";
import CafeSheet from "@/components/CafeSheet";
import type { Place } from "@/lib/location";
import { TUMBLER_PATH } from "@/components/Tumbler";

// Pixels between pin centres on the hero map; a pin is 34 wide.
const PIN_GAP = 64;

type LocatedCafe = Cafe & { latitude: number; longitude: number };

const cafeIcon = L.divIcon({
  className: "brewmap-marker-wrapper",
  html: `<div class="brewmap-marker"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="${TUMBLER_PATH}"/></svg></div>`,
  iconSize: [34, 34],
  iconAnchor: [17, 17],
});

const hereIcon = L.divIcon({ className: "brewmap-here", iconSize: [18, 18] });

const canAnimate = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Shows every result, or only the closest few when the visitor asked for cafés near them.
function fitAll(map: L.Map, cafes: LocatedCafe[], here?: Place) {
  if (cafes.length === 0) return;
  const places: Place[] = here ? [here, ...cafes.slice(0, 8)] : cafes;
  map.fitBounds(places.map((place) => [place.latitude, place.longitude] as [number, number]), {
    padding: [24, 24],
    maxZoom: here ? 16 : 14,
    animate: canAnimate(),
  });
}

type DotsProps = { cafes: LocatedCafe[]; size: number; baseZoom: number; onPick: (cafe: LocatedCafe) => void };

// Every café as a small dot that grows as you zoom in. Drawn on one canvas, so hundreds stay quick.
const Dots = memo(function Dots({ cafes, size, baseZoom, onPick }: DotsProps) {
  const map = useMapEvents({ zoomend: () => setZoom(map.getZoom()) });
  const [zoom, setZoom] = useState(() => map.getZoom());
  // The tolerance makes a dot easier to hit than it looks.
  const renderer = useMemo(() => L.canvas({ tolerance: 6 }), []);
  const radius = size + Math.max(0, zoom - baseZoom) * 1.2;

  return cafes.map((cafe) => (
    <CircleMarker
      key={cafe.id}
      center={[cafe.latitude, cafe.longitude]}
      radius={radius}
      renderer={renderer}
      stroke={false}
      fillColor="#c99d6c"
      fillOpacity={0.6}
      bubblingMouseEvents={false}
      eventHandlers={{ click: () => onPick(cafe) }}
    />
  ));
});

// Glides to the café being hovered in the list, and back out once nothing is selected.
function FollowSelected({ cafe, cafes, here, onMap }: { cafe?: LocatedCafe; cafes: LocatedCafe[]; here?: Place; onMap: boolean }) {
  const map = useMap();
  const wasSelected = useRef(false);

  useEffect(() => {
    if (!cafe) {
      if (wasSelected.current) fitAll(map, cafes, here);
      wasSelected.current = false;
      return;
    }
    wasSelected.current = true;
    // A café picked on the map is already in view, and on phones the map may be hidden.
    if (onMap || map.getSize().x === 0) return;
    // Wait a moment so sweeping the pointer across the list does not drag the map along.
    const timer = setTimeout(() => {
      map.flyTo([cafe.latitude, cafe.longitude], 15, { duration: 0.9, animate: canAnimate() });
    }, 160);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, cafe?.id]);

  return null;
}

function FitResults({ cafes, here }: { cafes: LocatedCafe[]; here?: Place }) {
  const map = useMap();
  // Sorting reorders the list without changing the places, so it must not move the map.
  const key = cafes.map((cafe) => cafe.id).sort().join();

  useEffect(() => {
    const fit = () => fitAll(map, cafes, here);
    if (map.getSize().x > 0) fit();

    // On phones the map starts hidden behind the list, where Leaflet measures it as 0px wide.
    const observer = new ResizeObserver(() => {
      const wasHidden = map.getSize().x === 0;
      map.invalidateSize();
      if (wasHidden) fit();
    });
    observer.observe(map.getContainer());
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, key, here]);

  return null;
}

function useMedia(query: string) {
  const subscribe = useCallback((update: () => void) => {
    const media = window.matchMedia(query);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
}

// Closes the sheet when the map is tapped, and keeps the picked café from hiding behind it.
function SheetOnMap({ cafe, still, onClose }: { cafe?: LocatedCafe; still: boolean; onClose: () => void }) {
  const map = useMapEvents({ click: onClose });
  useEffect(() => {
    if (!cafe || still) return;
    const covered = map.getContainer().getBoundingClientRect().bottom - (window.innerHeight - 220);
    map.panInside([cafe.latitude, cafe.longitude], { paddingTopLeft: [32, 72], paddingBottomRight: [32, Math.max(0, covered) + 32], animate: canAnimate() });
  }, [map, cafe, still]);
  return null;
}

export default function CafeMap({
  items,
  selected,
  onSelect,
  hero = false,
  here,
  hidden = false,
}: {
  items: Cafe[];
  selected?: string;
  onSelect?: (id?: string) => void;
  hero?: boolean;
  here?: Place;
  // True while a phone shows the list instead of this map.
  hidden?: boolean;
}) {
  const cafes = useMemo(
    () => items.filter((cafe): cafe is LocatedCafe => cafe.latitude != null && cafe.longitude != null),
    [items]
  );
  const [picked, setPicked] = useState<LocatedCafe>();
  const stacked = useMedia("(max-width: 900px)");
  const phone = useMedia("(max-width: 760px)");
  const unpick = useCallback(() => setPicked(undefined), []);

  const current = cafes.find((cafe) => cafe.id === selected);

  // Moving on to another card in the list closes the popup left open on the map.
  useEffect(() => {
    setPicked((cafe) => (cafe?.id === selected ? cafe : undefined));
  }, [selected]);

  const pick = useCallback((cafe: LocatedCafe) => {
    setPicked(cafe);
    onSelect?.(cafe.id);
  }, [onSelect]);

  // Wide hero: the coast sits left of centre so the headline lies over the Bay of Bengal.
  const view: { center: [number, number]; zoom: number } =
    hero && !stacked ? { center: [13.0, 80.3], zoom: 12 } : { center: [13.0, 80.24], zoom: 11 };

  // The hero pins checked cafés that sit well apart and leaves the rest to the dots, so the city stays readable.
  const pinned = useMemo(() => {
    if (!hero) return [];
    const taken: { x: number; y: number }[] = [];
    return cafes.filter((cafe) => {
      if (cafe.unchecked) return false;
      const point = project(cafe.latitude, cafe.longitude, view.zoom);
      if (taken.some((other) => Math.hypot(other.x - point.x, other.y - point.y) < PIN_GAP)) return false;
      taken.push(point);
      return true;
    });
  }, [cafes, hero, view.zoom]);

  return (
    <div className="leaflet-map-shell">
      <MapContainer
        // Leaflet reads its starting view once, so the hero starts over when its layout flips.
        key={hero ? String(stacked) : undefined}
        {...view}
        minZoom={hero ? view.zoom : undefined}
        // The hero spans the page, so it must let the wheel and one-finger swipes scroll past it.
        scrollWheelZoom={!hero}
        dragging={!hero || !L.Browser.mobile}
        className="leaflet-map"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors &copy; CARTO'
          url={`https://{s}.basemaps.cartocdn.com/${hero ? "dark_nolabels" : "dark_all"}/{z}/{x}/{y}{r}.png?key=${process.env.NEXT_PUBLIC_CARTO_BASEMAP_KEY}`}
          subdomains="abcd"
          maxZoom={20}
        />

        {!hero && <FitResults cafes={cafes} here={here} />}
        {!hero && <FollowSelected cafe={current} cafes={cafes} here={here} onMap={picked?.id === current?.id} />}

        <Dots cafes={cafes} size={hero ? 2 : 3} baseZoom={hero ? view.zoom : 11} onPick={pick} />

        {pinned.map((cafe) => (
          <Marker key={cafe.id} position={[cafe.latitude, cafe.longitude]} icon={cafeIcon} title={cafe.name} eventHandlers={{ click: () => pick(cafe) }} />
        ))}
        {!hero && current && <Marker key={current.id} position={[current.latitude, current.longitude]} icon={cafeIcon} interactive={false} />}

        {here && <Marker position={[here.latitude, here.longitude]} icon={hereIcon} title="You are here" alt="You are here" interactive={false} />}

        {phone && <SheetOnMap cafe={picked} still={hero} onClose={unpick} />}
        {picked && !phone && (
          <Popup
            key={picked.id}
            position={[picked.latitude, picked.longitude]}
            offset={[0, -14]}
            eventHandlers={{ remove: () => setPicked((cafe) => (cafe === picked ? undefined : cafe)) }}
          >
            <div className="brewmap-popup">
              <strong>{picked.name}</strong>
              <span>{picked.area}</span>
              <div>
                <Link href={`/cafe/${picked.id}`}>View café</Link>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(picked.mapsQuery)}`} target="_blank" rel="noreferrer">
                  Directions
                </a>
              </div>
            </div>
          </Popup>
        )}
      </MapContainer>
      {phone && <CafeSheet cafe={hidden ? undefined : picked} onClose={unpick} />}
      {!hero && current && (
        <button type="button" className="button-secondary map-reset" onClick={() => onSelect?.()}>Show all on map</button>
      )}
    </div>
  );
}
