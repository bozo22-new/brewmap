
"use client";


import { useEffect, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import { Cafe } from "@/lib/cafes";

const cafeIcon = L.divIcon({
  className: "brewmap-marker-wrapper",
  html: '<div class="brewmap-marker">☕</div>',
  iconSize: [38, 38],
  iconAnchor: [19, 19],
  popupAnchor: [0, -20],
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
    <div className="leaflet-map-shell">
      <MapContainer
        center={[13.0827, 80.2707]}
        zoom={11}
        scrollWheelZoom
        className="leaflet-map"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors &copy; CARTO'
          url={`https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png?key=${process.env.NEXT_PUBLIC_CARTO_BASEMAP_KEY}`}
          subdomains="abcd"
          maxZoom={20}
        />
        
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
    </div>
  );
}
