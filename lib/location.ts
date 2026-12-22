export type Place = { latitude: number; longitude: number };

const CHENNAI: Place = { latitude: 13.05, longitude: 80.22 };

// Kept for this visit only, so going back to the results does not ask again. It never leaves the browser.
let here: Place | undefined;
export const knownPlace = () => here;

// Straight-line distance; the earth is flat enough across one city.
export function kilometres(a: Place, b: Place) {
  const x = (b.longitude - a.longitude) * Math.cos(((a.latitude + b.latitude) * Math.PI) / 360);
  return Math.hypot(x, b.latitude - a.latitude) * 111.2;
}

export function formatDistance(km: number) {
  if (km < 0.975) return `${Math.max(50, Math.round(km * 20) * 50)} m`;
  return `${km < 10 ? km.toFixed(1) : Math.round(km)} km`;
}

// Resolves with where the visitor is, or rejects with a message that can be shown to them.
export function locate() {
  return new Promise<Place>((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("This browser can’t share your location."));
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const place = { latitude: coords.latitude, longitude: coords.longitude };
        if (kilometres(place, CHENNAI) > 60) return reject(new Error("You seem to be outside Chennai. Pick a neighbourhood instead."));
        here = place;
        resolve(place);
      },
      (error) =>
        reject(new Error(error.code === error.PERMISSION_DENIED
          ? "Location is turned off for this site. Allow it in your browser’s settings, or pick a neighbourhood."
          : "We couldn’t find where you are. Try again, or pick a neighbourhood.")),
      { timeout: 15_000, maximumAge: 60_000 }
    );
  });
}
