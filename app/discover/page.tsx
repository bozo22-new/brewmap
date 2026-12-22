import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Cafe } from "@/lib/cafes";
import { collections } from "@/lib/collections";
import CafeGrid from "@/components/CafeGrid";
import SurpriseMe from "@/components/SurpriseMe";

const title = "Discover cafés in Chennai";
const description = "Chennai cafés sorted by what you’re after: a table to study at, a date, specialty coffee, outdoor seating, dessert or somewhere open late.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/discover" }, openGraph: { title, description, type: "website", siteName: "BrewMap" } };

// No café, or branch of the same café, appears twice on the page.
const used = new Set<string>();
const sections = collections.map((collection, index) => {
  const asMenu = index % 2 === 1;
  const picks: Cafe[] = [];
  for (const cafe of collection.cafes) {
    if (used.has(cafe.name) || (!cafe.image && !(asMenu && picks.length))) continue;
    used.add(cafe.name);
    picks.push(cafe);
    if (picks.length === (asMenu ? 7 : 4)) break;
  }
  return { ...collection, asMenu, picks };
});

export default function Discover() {
  return (
    <main>
      <div className="site-width discover-top">
        <div>
          <h1>What kind of café are you after?</h1>
          <nav className="chip-row" aria-label="Collections">
            {collections.map(({ slug, label, path }) => <Link key={slug} className="chip" href={path}>{label}</Link>)}
          </nav>
        </div>
        <SurpriseMe />
      </div>

      {sections.map(({ slug, title, line, path, cafes, asMenu, picks }) => (
        <section key={slug} className={`collection${asMenu ? " featured-section" : ""}`} aria-labelledby={slug}>
          <div className="site-width">
            <div className="section-heading">
              <div>
                <h2 id={slug}>{title}</h2>
                <p>{line}</p>
              </div>
              <Link href={path} className="text-link">See all {cafes.length}<span className="sr-only"> {title.toLowerCase()}</span> <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" /></Link>
            </div>
            {asMenu ? (
              <div className="collection-menu">
                <CafeGrid items={[{ cafe: picks[0] }]} />
                <ul>
                  {picks.slice(1).map((cafe) => (
                    <li key={cafe.id}><Link href={`/cafe/${cafe.id}`}><span>{cafe.name}</span><span>{cafe.area}</span></Link></li>
                  ))}
                </ul>
              </div>
            ) : (
              <CafeGrid items={picks.map((cafe) => ({ cafe }))} />
            )}
          </div>
        </section>
      ))}
    </main>
  );
}
