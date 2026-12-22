import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Star, Trees, Volume1, Wifi, Zap } from "lucide-react";
import { cafes } from "@/lib/cafes";
import CafePicture from "@/components/CafePicture";
import { BackToResults, SaveCafe } from "@/components/CafeActions";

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
    openGraph: { title, description, type: "website", siteName: "BrewMap" },
  };
}

export default async function CafeDetail({ params }: Props) {
  const { id } = await params;
  const cafe = cafes.find((item) => item.id === id);

  if (!cafe) notFound();

  // mapsQuery is "name, address"; the name is already the page title.
  const address = cafe.mapsQuery.split(", ").slice(1).join(", ");
  const amenities = [
    [Wifi, "Wi-Fi", cafe.wifi],
    [Zap, "Power outlets", cafe.outlets],
    [Volume1, "Quiet", cafe.quiet],
    [Trees, "Outdoor seating", cafe.outdoor],
  ] as const;

  return (
    <main className="detail-page">
      <BackToResults />
      <h1>{cafe.name}</h1>
      <p className="detail-meta">
        <span>{cafe.area}</span>
        {cafe.rating !== "—" && <span className="rating"><Star size={14} fill="currentColor" aria-hidden="true" />{cafe.rating} from {cafe.reviews.toLocaleString("en-IN")} reviews</span>}
        {cafe.price !== "—" && <span>{cafe.price}</span>}
      </p>
      <CafePicture cafe={cafe} large />

      <div className="detail-columns">
        <section aria-label={`${cafe.name} details`}>
          <p className="detail-copy">{cafe.unchecked ? "This listing comes from open map data and we haven’t checked it yet. Look it up in Google Maps before you go, in case it has moved or closed." : cafe.description}</p>
          <p className="detail-tags">{cafe.tags.join(", ")}</p>

          {!cafe.unchecked && <>
          <h2>Amenities</h2>
          <ul className="amenities">
            {amenities.map(([Icon, label, listed]) => (
              <li className={listed ? "is-listed" : undefined} key={label}>
                <Icon size={18} strokeWidth={1.5} aria-hidden="true" />{label}<span>{listed ? "Listed" : "Not confirmed"}</span>
              </li>
            ))}
          </ul>
          <p className="detail-note">Amenities and ratings come from public listings and may have changed. The photo is a stand-in and does not show this café.</p>
          </>}
        </section>

        <aside className="visit-card" aria-labelledby="visit-title">
          <h2 id="visit-title">Getting there</h2>
          <address>{address}</address>
          <p>Check opening hours before you go.</p>
          <a className="button-primary" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cafe.mapsQuery)}`} target="_blank" rel="noreferrer">Get directions</a>
          <SaveCafe id={cafe.id} />
        </aside>
      </div>
    </main>
  );
}
