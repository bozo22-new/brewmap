# BrewMap

BrewMap is a café discovery guide for Chennai. Search listings by name, neighbourhood, mood or listed amenity; compare them on a map; and save cafés in this browser.

## Run locally

1. Install Node.js 20 or later.
2. In the project folder, run:

```bash
npm install
npm run dev
```

3. Open http://localhost:3000

## What's included

- Responsive home, explore, saved cafés and café detail pages
- Chennai café listings in `lib/cafes.ts`
- Search, neighbourhood, mood, amenity and sort controls
- Leaflet map tiles from OpenStreetMap, with café markers and clustering
- Google Maps search links for directions
- Browser-local saved cafés using local storage
- Funnel Display and Funnel Sans type with a warm espresso and caramel palette

## Data notes

The listings are venue candidates compiled from public sources. Ratings and review counts are snapshots. An amenity that is not listed has not been verified and may still be available at the venue. Café photographs are representative Unsplash images, not verified photographs of the listed venues. Confirm venue details before visiting or publishing the guide.

## Not connected yet

The project does not include live Google Places data, user accounts, server-side saved cafés, community reviews or a database. The map uses OpenStreetMap tiles and the directions action opens a Google Maps search.

Never commit API keys. Copy `.env.example` to `.env.local` when configuring integrations.
