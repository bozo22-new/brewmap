
"use client";


import { useEffect, useMemo } from "react";
import Link from "next/link";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import { MapPin } from "lucide-react";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import { Cafe } from "@/lib/cafes";

const cafeIcon = L.divIcon({
  className: "brewmap-marker-wrapper",
  html: '<div class="brewmap-marker">☕</div>',
  iconSize: [44, 44],
  iconAnchor: [22, 22],
  popupAnchor: [0, -23],
});

function MapFocus({ cafe }: { cafe?: Cafe }) {
  const map = useMap();

  useEffect(() => {
    if (cafe?.latitude != null && cafe?.longitude != null) {
      map.flyTo([cafe.latitude, cafe.longitude], 15, {
        duration: 0.7,
      });
    }
  }, [cafe, map]);

  return null;
}

function MapResizeObserver() {
  const map = useMap();

  useEffect(() => {
    const container = map.getContainer();
    const observer = new ResizeObserver(() => map.invalidateSize({ pan: false }));
    observer.observe(container);
    return () => observer.disconnect();
  }, [map]);

  return null;
}

export default function CafeMap({
  items,
  selected,
  onSelect,
}: {
  items: Cafe[];
  selected?: string;
  onSelect: (id: string) => void;
}) {
  const locatedCafes = items.filter(
    (cafe) =>
      cafe.latitude != null &&
      cafe.longitude != null
  );

  const selectedCafe = useMemo(
    () => locatedCafes.find((cafe) => cafe.id === selected),
    [locatedCafes, selected]
  );

  return (
    <div className="leaflet-map-shell" role="region" aria-label="Map of café locations in Chennai">
      <MapContainer
        center={[13.0827, 80.2707]}
        zoom={11}
        scrollWheelZoom
        className="leaflet-map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapResizeObserver />
        <MapFocus cafe={selectedCafe} />

<MarkerClusterGroup
  chunkedLoading
  showCoverageOnHover={false}
  spiderfyOnMaxZoom
  maxClusterRadius={45}
>
  {locatedCafes.map((cafe) => (
    <Marker
      key={cafe.id}
      position={[cafe.latitude!, cafe.longitude!]}
      icon={cafeIcon}
      eventHandlers={{
        click: () => onSelect(cafe.id),
      }}
    >
      <Popup>
        <div className="brewmap-popup">
          <strong>{cafe.name}</strong>
          <span>{cafe.area}</span>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cafe.mapsQuery)}`}
            target="_blank"
            rel="noreferrer"
          >
            Get directions ↗
          </a>
        </div>
      </Popup>
    </Marker>
  ))}
</MarkerClusterGroup>
      </MapContainer>

      {locatedCafes.length === 0 && (
        <div className="map-loading-note">
          Café locations will appear here as we add their coordinates.
        </div>
      )}
      {selectedCafe && (
        <div className="map-note">
          <MapPin size={17} aria-hidden="true" />
          <div><strong>{selectedCafe.name}</strong><span>{selectedCafe.area}, Chennai</span></div>
          <Link href={`/cafe/${selectedCafe.id}`}>View café <span aria-hidden="true">↗</span></Link>
        </div>
      )}
    </div>
  );
}
