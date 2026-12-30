import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, Trees, Volume1, Wifi, Zap } from "lucide-react";
import { cafes } from "@/lib/cafes";
import type { Cafe } from "@/lib/cafes";
import { formatDistance, kilometres } from "@/lib/location";
import { hoursForSearch } from "@/lib/hours";
import { areaPath, reportUrl, siteUrl } from "@/lib/site";
import CafeGrid from "@/components/CafeGrid";
import CafePicture from "@/components/CafePicture";
import OpeningHours from "@/components/OpeningHours";
import { BackToResults, CafeLists, CafeNote } from "@/components/CafeActions";

// The four closest cafés, for when this one is full or shut.
function closestTo({ id, latitude, longitude }: Cafe) {
  if (latitude == null || longitude == null) return [];
  return cafes
    .flatMap((cafe) => cafe.id !== id && cafe.latitude != null && cafe.longitude != null
      ? [{ cafe, km: kilometres({ latitude, longitude }, { latitude: cafe.latitude, longitude: cafe.longitude }) }]
      : [])
    .sort((a, b) => a.km - b.km)
    .slice(0, 4)
    .map(({ cafe, km }) => ({ cafe, distance: formatDistance(km) }));
}

type Props = { params: Promise<{ id: string }> };

// Every café is built ahead of time, so any other address is a real 404.
export const dynamicParams = false;
export const generateStaticParams = () => cafes.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const cafe = cafes.find((item) => item.id === id);
  if (!cafe) return {};

  const title = `${cafe.name}, ${cafe.area}`;
  const description = cafe.description || `${cafe.tags[0]} in ${cafe.area}, Chennai. See where it is on the map and get directions.`;
  return {
    title,
    description,
    alternates: { canonical: `/cafe/${id}` },
    // Unchecked pages say nearly the same thing, so search engines skip them until we have looked into the café.
    robots: cafe.unchecked ? { index: false } : undefined,
    openGraph: { title, description, type: "website", siteName: "BrewMap" },
  };
}

export default async function CafeDetail({ params }: Props) {
  const { id } = await params;
  const cafe = cafes.find((item) => item.id === id);

  if (!cafe) notFound();

  const report = reportUrl(cafe);
  // mapsQuery is "name, address"; the name is already the page title.
  const address = cafe.mapsQuery.split(", ").slice(1).join(", ");
  const nearby = closestTo(cafe);
  const amenities = ([
    [Wifi, "Wi-Fi", cafe.wifi],
    [Zap, "Power outlets", cafe.outlets],
    [Volume1, "Quiet", cafe.quiet],
    [Trees, "Outdoor seating", cafe.outdoor],
  ] as const).filter(([, , listed]) => listed);

  // Facts for search engines. Ratings come from other sites and the stock photo is not the café, so both stay out.
  const facts = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: cafe.name,
    url: `${siteUrl}/cafe/${cafe.id}`,
    description: cafe.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.replace(/,? Chennai( \d{6})?$/, "") || undefined,
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: address.match(/\b\d{6}$/)?.[0],
      addressCountry: "IN",
    },
    geo: cafe.latitude != null ? { "@type": "GeoCoordinates", latitude: cafe.latitude, longitude: cafe.longitude } : undefined,
    openingHoursSpecification: cafe.hours && hoursForSearch(cafe.hours),
  };

  return (
    <main className="detail-page">
      {!cafe.unchecked && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(facts).replace(/</g, "\\u003c") }} />}
      <BackToResults />
      <h1>{cafe.name}</h1>
      <p className="detail-meta">
        <Link href={areaPath(cafe.area)}>{cafe.area}</Link>
        {cafe.rating !== "—" && <span className="rating"><Star size={14} fill="currentColor" aria-hidden="true" />{cafe.rating} from {cafe.reviews.toLocaleString("en-IN")} reviews</span>}
        {cafe.price !== "—" && <span>{cafe.price}</span>}
      </p>
      <div className="detail-picture"><CafePicture cafe={cafe} large /></div>

      <div className="detail-columns">
        <section aria-label={`${cafe.name} details`}>
          <p className="detail-copy">{cafe.unchecked ? "This listing comes from open map data and we haven’t checked it yet. Look it up in Google Maps before you go, in case it has moved or closed." : cafe.description}</p>
          <p className="detail-tags">{cafe.tags.join(", ")}</p>

          {!cafe.unchecked && <>
          {amenities.length > 0 && <>
          <h2>Amenities</h2>
          <ul className="amenities">
            {amenities.map(([Icon, label]) => <li key={label}><Icon size={18} strokeWidth={1.5} aria-hidden="true" />{label}</li>)}
          </ul>
          </>}
          <p className="detail-note">These details come from public listings and may have changed. If you need Wi-Fi or a plug point, call ahead.</p>
          </>}
        </section>

        <aside className="visit-card" aria-labelledby="visit-title">
          <h2 id="visit-title">Getting there</h2>
          <address>{address}</address>
          {cafe.hours ? <OpeningHours hours={cafe.hours} /> : <p>Check opening hours before you go.</p>}
          <a className="button-primary" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cafe.mapsQuery)}`} target="_blank" rel="noreferrer">Get directions</a>
          <CafeLists cafe={{ id: cafe.id, name: cafe.name }} />
          <CafeNote id={cafe.id} />
          {report && <a className="report-link" href={report} target="_blank" rel="noreferrer">Closed, or something wrong? Tell us</a>}
        </aside>
      </div>

      {nearby.length > 0 && (
        <section className="nearby" aria-labelledby="nearby-title">
          <h2 id="nearby-title">Cafés nearby</h2>
          <CafeGrid items={nearby} />
        </section>
      )}
    </main>
  );
}
