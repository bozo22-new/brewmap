"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, Search } from "lucide-react";
import { areas, cafes } from "@/lib/cafes";
import { areaPath } from "@/lib/site";
import AreaTile from "@/components/AreaTile";
import CafeCard from "@/components/CafeCard";
import CafeMap from "@/components/CafeMapLoader";
import NearMeButton from "@/components/NearMeButton";
import { useSavedCafes } from "@/components/SavedCafesProvider";

const moods = ["Work & study", "Catch up", "Coffee date", "Specialty coffee"];
const neighbourhoods = areas
  .filter((area) => area !== "All areas")
  .map((area) => ({ area, cafes: cafes.filter((cafe) => cafe.area === area) }))
  .sort((a, b) => b.cafes.length - a.cafes.length);
const featured = cafes.filter((cafe) => cafe.featured).slice(0, 4);

export default function Home() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [problem, setProblem] = useState("");
  const { isSaved, toggleSaved } = useSavedCafes();

  function searchCafes(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    router.push(value ? `/explore?q=${encodeURIComponent(value)}` : "/explore");
  }

  return (
    <main>
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-body site-width">
          <div className="hero-copy">
            <h1 id="home-title">Chennai, one coffee at a time</h1>
            <p className="hero-sub">From filter coffee in T. Nagar to a courtyard bar in Nungambakkam. Pick a pin, or search by name, area or mood.</p>
            <form className="search-box" onSubmit={searchCafes} role="search">
              <Search size={18} strokeWidth={1.5} aria-hidden="true" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search cafés by name, area or mood" placeholder="Name, area or mood" />
              <button type="submit">Find cafés</button>
            </form>
            <div className="chip-row" role="group" aria-label="Quick searches">
              <NearMeButton onFound={() => router.push("/explore?sort=near")} onProblem={setProblem} />
              {moods.map((mood) => (
                <button className="chip" key={mood} type="button" onClick={() => router.push(`/explore?q=${encodeURIComponent(mood)}`)}>{mood}</button>
              ))}
            </div>
            <p className="near-problem" role="status">{problem}</p>
          </div>
        </div>
        <div className="hero-map"><CafeMap hero items={cafes} /></div>
      </section>

      <section className="section featured-section" aria-labelledby="featured-title">
        <div className="site-width">
          <div className="section-heading">
            <h2 id="featured-title">Four cafés to start with</h2>
            <Link href="/discover" className="text-link">More places to try <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" /></Link>
          </div>
          <div className="featured-grid">
            {featured.map((cafe) => <CafeCard key={cafe.id} cafe={cafe} saved={isSaved(cafe.id)} onSave={() => toggleSaved(cafe.id)} />)}
          </div>
        </div>
      </section>

      <section className="section" id="neighbourhoods" aria-labelledby="areas-title">
        <div className="site-width">
          <h2 id="areas-title">Browse by neighbourhood</h2>
          <ul className="area-mosaic">
            {neighbourhoods.slice(0, 20).map((neighbourhood, index) => (
              <li key={neighbourhood.area}>
                <AreaTile {...neighbourhood} size={index === 0 ? "large" : index === 1 ? "wide" : undefined} />
              </li>
            ))}
          </ul>
          <div className="chip-row more-areas" role="group" aria-label="More neighbourhoods">
            {neighbourhoods.slice(20).map(({ area }) => (
              <Link className="chip" key={area} href={areaPath(area)}>{area}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section featured-section" id="about" aria-labelledby="about-title">
        <div className="site-width split">
          <h2 id="about-title">Where the listings come from</h2>
          <div className="about-copy">
            <p>Listings with a description are put together from the café’s own website, its public listing or a published write-up. Wi-Fi, quiet and outdoor seating are marked when one of those sources mentions them.</p>
            <p>Listings marked “not checked yet” come from Overture Maps, an open map dataset, so some may have moved or closed.</p>
            <p>Opening hours come from the same sources. “Near me” works in your browser, and your location isn’t sent to us. The map pictures come from CARTO, which can see roughly which part of the city you’re looking at. We count visits to each page without cookies, and leave out what you search for.</p>
            <p>If something isn’t marked, it hasn’t been confirmed yet. The café may still have it, so call ahead if you’re counting on it.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
