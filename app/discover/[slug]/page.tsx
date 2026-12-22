import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { collections } from "@/lib/collections";
import CafeGrid from "@/components/CafeGrid";
import CafeMap from "@/components/CafeMapLoader";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => collections.find((collection) => collection.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => collections.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const collection = find((await params).slug);
  if (!collection) return {};
  const title = `${collection.title}, Chennai`;
  const description = `${collection.cafes.length} Chennai cafés on one map. ${collection.line}`;
  return { title, description, alternates: { canonical: collection.path }, openGraph: { title, description, type: "website", siteName: "BrewMap" } };
}

export default async function Collection({ params }: Props) {
  const collection = find((await params).slug);
  if (!collection) notFound();

  return (
    <main className="explore-page">
      <Link href="/discover" className="back-link"><ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />Discover</Link>
      <h1>{collection.title}</h1>
      <p className="area-intro">{collection.line}</p>
      <div className="area-page-map"><CafeMap items={collection.cafes} /></div>
      <CafeGrid items={collection.cafes.map((cafe) => ({ cafe }))} />
      <section className="nearby" aria-labelledby="more-title">
        <h2 id="more-title">More to discover</h2>
        <div className="chip-row">
          {collections.filter((other) => other !== collection).map(({ slug, label, path }) => <Link className="chip" key={slug} href={path}>{label}</Link>)}
        </div>
      </section>
    </main>
  );
}
