import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { areas, cafes } from "@/lib/cafes";
import type { Cafe } from "@/lib/cafes";
import { kilometres } from "@/lib/location";
import { areaPath } from "@/lib/site";
import CafeGrid from "@/components/CafeGrid";
import CafeMap from "@/components/CafeMapLoader";

type Props = { params: Promise<{ slug: string }> };

const neighbourhoods = areas.slice(1).map((name) => {
  const inArea = cafes.filter((cafe) => cafe.area === name);
  const located = inArea.filter((cafe) => cafe.latitude != null && cafe.longitude != null);
  const average = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
  const middle = { latitude: average(located.map((cafe) => cafe.latitude!)), longitude: average(located.map((cafe) => cafe.longitude!)) };
  return { name, path: areaPath(name), cafes: inArea, middle };
});

const find = (slug: string) => neighbourhoods.find(({ path }) => path === `/area/${slug}`);

export const dynamicParams = false;
export const generateStaticParams = () => neighbourhoods.map(({ path }) => ({ slug: path.split("/").pop()! }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = find((await params).slug);
  if (!area) return {};
  const title = `Cafés in ${area.name}, Chennai`;
  const names = area.cafes.slice(0, 3).map((cafe) => cafe.name).join(", ");
  const description = `${area.cafes.length} cafés in ${area.name} on one map, including ${names}. See opening hours where they’re listed and get directions.`;
  return { title, description, alternates: { canonical: area.path }, openGraph: { title, description, type: "website", siteName: "BrewMap" } };
}

function coverage(inArea: Cafe[]) {
  const checked = inArea.filter((cafe) => !cafe.unchecked).length;
  if (checked === inArea.length) return `${checked} cafés, each put together from its own website, a public listing or a published write-up.`;
  const rest = "come from open map data, so some may have moved or closed.";
  return checked ? `We’ve looked into ${checked} of the ${inArea.length} cafés here. The others ${rest}` : `These ${inArea.length} listings ${rest}`;
}

export default async function Area({ params }: Props) {
  const area = find((await params).slug);
  if (!area) notFound();

  const closest = neighbourhoods
    .filter((other) => other !== area)
    .sort((a, b) => kilometres(area.middle, a.middle) - kilometres(area.middle, b.middle))
    .slice(0, 6);

  return (
    <main className="explore-page">
      <Link href="/#neighbourhoods" className="back-link"><ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />All neighbourhoods</Link>
      <h1>Cafés in {area.name}</h1>
      <p className="area-intro">{coverage(area.cafes)} <Link href={`/explore?area=${encodeURIComponent(area.name)}`}>Search and filter them</Link></p>
      <div className="area-page-map"><CafeMap items={area.cafes} /></div>
      <CafeGrid items={area.cafes.map((cafe) => ({ cafe }))} />
      <section className="nearby" aria-labelledby="closest-title">
        <h2 id="closest-title">Neighbourhoods close by</h2>
        <div className="chip-row">
          {closest.map(({ name, path }) => <Link className="chip" key={path} href={path}>{name}</Link>)}
        </div>
      </section>
    </main>
  );
}
