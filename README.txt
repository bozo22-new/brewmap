BREWMAP REAL CHENNAI CAFE DATA PATCH

Copy these files into the matching folders in your existing BrewMap project:
- lib/cafes.ts
- components/CafeCard.tsx
- app/explore/page.tsx
- app/cafe/[id]/page.tsx

Allow the files to be replaced. Do not replace globals.css or the whole project.

What changed:
- Replaced the 8 fictional demo cafés with 30 real Chennai café listings / branches.
- Added sourceUrl per record for traceability.
- Unknown ratings and prices are shown as unavailable rather than invented.
- Only amenities with a source are marked as listed; other amenities remain unverified.
- Updated card and detail displays for missing ratings, review counts and prices.
- Updated mood matching and rating sorting for the new data.

Important data caveats:
- The images are representative stock placeholders, not photos of the actual venues.
- Public rating/review counts are snapshots and can change.
- A false amenity flag means not verified/listed in the source used, not necessarily absent at the venue.
- Check addresses, operating status, hours, ratings, prices and facilities again before public launch.
- Some area coverage is still thin, especially Velachery (one candidate); the current list has 30 records across the eight target areas.
