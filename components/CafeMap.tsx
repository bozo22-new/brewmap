"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import type { Cafe } from "@/lib/cafes";
import { TUMBLER_PATH } from "@/components/Tumbler";

type LocatedCafe = Cafe & { latitude: number; longitude: number };
// leaflet.markercluster does not add its types to Leaflet's namespace; these are the parts used here.
type ClusterGroup = { hasLayer: (layer: L.Layer) => boolean; getVisibleParent: (marker: L.Marker) => L.Marker | null };

const cafeIcon = L.divIcon({
  className: "brewmap-marker-wrapper",
  html: `<div class="brewmap-marker"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="${TUMBLER_PATH}"/></svg></div>`,
  iconSize: [34, 34],
  iconAnchor: [17, 17],
  popupAnchor: [0, -18],
});

const clusterIcon = (cluster: { getChildCount: () => number }) =>
  L.divIcon({
    className: "brewmap-marker-wrapper",
    html: `<div class="brewmap-marker is-cluster">${cluster.getChildCount()}</div>`,
    iconSize: [38, 38],
  });

function FitResults({ cafes }: { cafes: LocatedCafe[] }) {
  const map = useMap();
  // Sorting reorders the list without changing the places, so it must not move the map.
  const key = cafes.map((cafe) => cafe.id).sort().join();

  useEffect(() => {
    const fit = () => {
      if (cafes.length === 0) return;
      map.fitBounds(cafes.map((cafe) => [cafe.latitude, cafe.longitude] as [number, number]), {
        padding: [48, 48],
        maxZoom: 14,
        animate: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      });
    };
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
  }, [map, key]);

  return null;
}

export default function CafeMap({
  items,
  selected,
  onSelect,
  hero = false,
}: {
  items: Cafe[];
  selected?: string;
  onSelect?: (id: string) => void;
  hero?: boolean;
}) {
  const cafes = useMemo(
    () => items.filter((cafe): cafe is LocatedCafe => cafe.latitude != null && cafe.longitude != null),
    [items]
  );
  const markers = useRef(new Map<string, L.Marker>());
  const clusters = useRef<ClusterGroup>(null);
  const [stacked] = useState(() => window.matchMedia("(max-width: 900px)").matches);

  // Light the café's pin, or the cluster it is currently folded into, without moving the map.
  useEffect(() => {
    const marker = selected ? markers.current.get(selected) : undefined;
    if (!marker || !clusters.current?.hasLayer(marker)) return;
    const pin = (clusters.current.getVisibleParent(marker) ?? marker).getElement();
    pin?.classList.add("is-active");
    return () => pin?.classList.remove("is-active");
  }, [selected]);

  // Wide hero: the coast sits left of centre so the headline lies over the Bay of Bengal.
  const view: { center: [number, number]; zoom: number } =
    hero && !stacked ? { center: [13.0, 80.3], zoom: 12 } : { center: [13.0, 80.24], zoom: 11 };

  return (
    <div className="leaflet-map-shell">
      <MapContainer
        {...view}
        // The hero spans the page, so it must let the wheel and one-finger swipes scroll past it.
        scrollWheelZoom={!hero}
        dragging={!hero || !L.Browser.mobile}
        className="leaflet-map"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors &copy; CARTO'
          url={`https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=${process.env.NEXT_PUBLIC_CARTO_BASEMAP_KEY}`}
          subdomains="abcd"
          maxZoom={20}
        />

        {!hero && <FitResults cafes={cafes} />}

        <MarkerClusterGroup
          ref={clusters}
          chunkedLoading
          showCoverageOnHover={false}
          spiderfyOnMaxZoom
          maxClusterRadius={42}
          iconCreateFunction={clusterIcon}
        >
          {cafes.map((cafe) => (
            <Marker
              key={cafe.id}
              ref={(marker) => {
                if (marker) markers.current.set(cafe.id, marker);
                else markers.current.delete(cafe.id);
              }}
              position={[cafe.latitude, cafe.longitude]}
              icon={cafeIcon}
              title={cafe.name}
              eventHandlers={{ click: () => onSelect?.(cafe.id) }}
            >
              <Popup>
                <div className="brewmap-popup">
                  <strong>{cafe.name}</strong>
                  <span>{cafe.area}</span>
                  <div>
                    <Link href={`/cafe/${cafe.id}`}>View café</Link>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cafe.mapsQuery)}`} target="_blank" rel="noreferrer">
                      Directions
                    </a>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
}
